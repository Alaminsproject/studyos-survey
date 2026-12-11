const nodemailer = require('nodemailer');

function escapeHtml(input) {
  return String(input ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

exports.handler = async function (event) {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ success: false, error: 'Method Not Allowed' }),
    };
  }

  try {
    const data = JSON.parse(event.body || '{}');

    const name = String(data.name || '').trim();
    const mobile = String(data.mobile || '').trim();

    if (!name || !mobile || !data.consent) {
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          success: false,
          error: 'অনুগ্রহ করে তোমার নাম, মোবাইল নম্বর এবং সম্মতি বক্স পূরণ করো।',
        }),
      };
    }

    if (!process.env.SMTP_HOST || !process.env.SMTP_PORT || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
      return {
        statusCode: 503,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          success: false,
          error: 'ইমেইল সার্ভিস এখনো কনফিগার করা হয়নি (SMTP environment variables অনুপস্থিত)।',
        }),
      };
    }

    const portNum = parseInt(process.env.SMTP_PORT, 10);
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: portNum,
      secure: portNum === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const submittedAt = new Date().toLocaleString('en-US', {
      timeZone: 'Asia/Dhaka',
      dateStyle: 'full',
      timeStyle: 'medium',
    });

    const neededFeatures = Array.isArray(data.neededFeatures) && data.neededFeatures.length > 0
      ? data.neededFeatures.map(escapeHtml).join(', ')
      : 'উল্লেখ করা হয়নি';

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 620px; margin: 0 auto; padding: 24px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h2 style="color: #0369a1; margin-top: 0;">New StudyOS Survey Response</h2>
        <p style="color: #64748b; font-size: 13px; margin-bottom: 20px;">Submitted: ${escapeHtml(submittedAt)} (Bangladesh Time)</p>

        <div style="background: #ffffff; padding: 20px; border-radius: 6px; border: 1px solid #e2e8f0; line-height: 1.65; color: #0f172a; font-size: 14px;">
          <p><strong>নাম (Name):</strong> ${escapeHtml(name)}</p>
          <p><strong>মোবাইল নম্বর (Mobile):</strong> ${escapeHtml(mobile)}</p>
          <p><strong>শ্রেণি/বর্ষ (Class/Grade):</strong> ${escapeHtml(data.classGrade || 'দেওয়া হয়নি')}</p>
          <p><strong>প্রতিষ্ঠানের নাম (Institution):</strong> ${escapeHtml(data.institution || 'দেওয়া হয়নি')}</p>
          <p><strong>জেলা (District):</strong> ${escapeHtml(data.district || 'দেওয়া হয়নি')}</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 14px 0;" />
          <p><strong>আগে StudyOS ব্যবহার করেছে?:</strong> ${escapeHtml(data.hasUsed || 'উত্তর দেওয়া হয়নি')}</p>
          <p><strong>প্রয়োজনীয় মনে হওয়া ফিচার:</strong> ${neededFeatures}</p>
          <p><strong>বর্তমানে যেভাবে পড়াশোনা পরিচালনা করে:</strong><br/>${escapeHtml(data.currentManagement || 'উত্তর দেওয়া হয়নি')}</p>
          <p><strong>পড়াশোনা পরিচালনায় সবচেয়ে বড় সমস্যা:</strong><br/>${escapeHtml(data.biggestProblem || 'উত্তর দেওয়া হয়নি')}</p>
          <p><strong>সবচেয়ে আকর্ষণীয় ফিচার ও কারণ:</strong><br/>${escapeHtml(data.favoriteFeatureReason || 'উত্তর দেওয়া হয়নি')}</p>
          <p><strong>নতুন কী ফিচার চায়:</strong><br/>${escapeHtml(data.newFeatureWish || 'উত্তর দেওয়া হয়নি')}</p>
          <p><strong>StudyOS ব্যবহার করতে আগ্রহী?:</strong> ${escapeHtml(data.interestedToUse || 'উত্তর দেওয়া হয়নি')}</p>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"StudyOS Survey" <${process.env.SMTP_USER}>`,
      to: 'studyosbd@gmail.com',
      subject: `New StudyOS Survey Response - ${name}`,
      html: emailHtml,
    });

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        success: true,
        message: 'তোমার মতামত সফলভাবে studyosbd@gmail.com এ পাঠানো হয়েছে।',
      }),
    };
  } catch (error) {
    console.error('Survey email error:', error);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        success: false,
        error: 'ইমেইল পাঠানো সম্ভব হয়নি। অনুগ্রহ করে পরে আবার চেষ্টা করো।',
      }),
    };
  }
};
