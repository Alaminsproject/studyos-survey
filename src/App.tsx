/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Clock,
  Layers,
  Target,
  Flame,
  Award,
  Users,
  BookOpen,
  HelpCircle,
  BarChart3,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Send,
  ClipboardList,
  Mail,
  Copy,
  Check,
} from 'lucide-react';

const FEATURES = [
  { name: 'Study Timer', desc: 'মনোযোগ দিয়ে পড়ার সময় হিসাব রাখা।', icon: Clock },
  { name: 'Syllabus Tracking', desc: 'বিষয় ও অধ্যায়ের অগ্রগতি ট্র্যাক করা।', icon: Layers },
  { name: 'Daily Goals & Routine', desc: 'প্রতিদিনের পড়ার লক্ষ্য ও রুটিন ঠিক করা।', icon: Target },
  { name: 'XP & Streak', desc: 'নিয়মিত চর্চা ও ধারাবাহিকতায় উৎসাহ পাওয়া।', icon: Flame },
  { name: 'Extracurricular Activities', desc: 'পড়াশোনার বাইরের কার্যক্রম সংরক্ষণ করা।', icon: Award },
  { name: 'Community', desc: 'শিক্ষার্থীদের মধ্যে যোগাযোগ ও সহযোগিতা।', icon: Users },
  { name: 'Book Donation', desc: 'বই দেওয়া, অনুরোধ করা ও বিনিময় করা।', icon: BookOpen },
  { name: 'Quiz Zone', desc: 'কুইজের মাধ্যমে নিয়মিত অনুশীলন করা।', icon: HelpCircle },
  { name: 'Statistics', desc: 'নিজের অগ্রগতি ও পরিসংখ্যান বোঝা।', icon: BarChart3 },
];

const FEATURE_CHOICES = [
  'Study Timer',
  'Syllabus Tracking',
  'Daily Goals & Routine',
  'XP & Streak',
  'Extracurricular Activities',
  'Community',
  'Book Donation',
  'Quiz Zone',
  'Statistics',
];

const MANAGEMENT_METHODS = [
  'খাতা বা ডায়েরিতে রুটিন লিখে রাখি',
  'মনে মনে পরিকল্পনা করি',
  'মোবাইল অ্যাপ বা নোটস ব্যবহার করি',
  'নির্দিষ্ট কোনো নিয়ম এখনো গড়ে ওঠেনি',
];

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    classGrade: '',
    institution: '',
    district: '',
    hasUsed: '',
    neededFeatures: [] as string[],
    currentManagement: '',
    biggestProblem: '',
    favoriteFeatureReason: '',
    newFeatureWish: '',
    interestedToUse: '',
    consent: false,
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [mailtoLink, setMailtoLink] = useState('');
  const [formattedSummary, setFormattedSummary] = useState('');
  const [copied, setCopied] = useState(false);

  const toggleFeatureChoice = (feature: string) => {
    setFormData((prev) => ({
      ...prev,
      neededFeatures: prev.neededFeatures.includes(feature)
        ? prev.neededFeatures.filter((item) => item !== feature)
        : [...prev.neededFeatures, feature],
    }));
  };

  const handleCopySummary = async () => {
    if (!formattedSummary) return;
    try {
      await navigator.clipboard.writeText(formattedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = formData.name.trim();
    const trimmedMobile = formData.mobile.trim();

    if (!trimmedName || !trimmedMobile) {
      setErrorMsg('অনুগ্রহ করে তোমার নাম এবং মোবাইল নম্বর অবশ্যই দাও। বাকি প্রশ্নগুলো ঐচ্ছিক।');
      return;
    }

    const digitsOnly = trimmedMobile.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      setErrorMsg('অনুগ্রহ করে একটি সঠিক মোবাইল নম্বর দাও (যেমন: 01XXXXXXXXX)।');
      return;
    }

    if (!formData.consent) {
      setErrorMsg('ফর্ম জমা দেওয়ার আগে সম্মতি বক্সে টিক চিহ্ন দাও।');
      return;
    }

    const lines = [
      'New StudyOS Survey Response',
      '----------------------------------------',
      `১. নাম: ${trimmedName}`,
      `২. মোবাইল নম্বর: ${trimmedMobile}`,
      `৩. শ্রেণি/বর্ষ: ${formData.classGrade.trim() || 'দেওয়া হয়নি'}`,
      `৪. প্রতিষ্ঠান: ${formData.institution.trim() || 'দেওয়া হয়নি'}`,
      `৫. জেলা: ${formData.district.trim() || 'দেওয়া হয়নি'}`,
      `৬. আগে StudyOS ব্যবহার করেছে?: ${formData.hasUsed || 'উত্তর দেওয়া হয়নি'}`,
      `৭. প্রয়োজনীয় ফিচার: ${
        formData.neededFeatures.length > 0
          ? formData.neededFeatures.join(', ')
          : 'নির্বাচন করা হয়নি'
      }`,
      `৮. বর্তমানে যেভাবে পড়াশোনা পরিচালনা করে: ${formData.currentManagement || 'উত্তর দেওয়া হয়নি'}`,
      `৯. পড়াশোনায় সবচেয়ে বড় সমস্যা: ${formData.biggestProblem.trim() || 'উত্তর দেওয়া হয়নি'}`,
      `১০. সবচেয়ে আকর্ষণীয় ফিচার ও কারণ: ${formData.favoriteFeatureReason.trim() || 'উত্তর দেওয়া হয়নি'}`,
      `১১. নতুন কী ফিচার দেখতে চায়: ${formData.newFeatureWish.trim() || 'উত্তর দেওয়া হয়নি'}`,
      `১২. StudyOS ব্যবহার করতে আগ্রহী?: ${formData.interestedToUse || 'উত্তর দেওয়া হয়নি'}`,
      '----------------------------------------',
      'সম্মতি: হ্যাঁ, StudyOS গবেষণা ও যোগাযোগের জন্য তথ্য ব্যবহারের সম্মতি দেওয়া হয়েছে।',
    ];

    const bodyText = lines.join('\n');
    const subjectText = `New StudyOS Survey Response - ${trimmedName}`;
    const url = `mailto:studyosbd@gmail.com?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyText)}`;

    setFormattedSummary(bodyText);
    setMailtoLink(url);
    setCopied(false);

    // Trigger mailto client via anchor click (avoids window.open / window.alert)
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Compact Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <a href="#survey" className="text-lg font-bold text-sky-700 whitespace-nowrap">
            StudyOS
          </a>
          <div className="flex items-center gap-4">
            <a
              href="#survey"
              className="text-xs sm:text-sm font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap"
            >
              সার্ভে ফর্ম
            </a>
            <a
              href="https://studyosbd.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>Explore the StudyOS App</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        {/* Part 1: Short Introduction Before the Survey */}
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 space-y-5">
          <div>
            <p className="text-xs font-semibold text-teal-700 mb-1">
              StudyOS পরিচিতি · শিক্ষার্থী মতামত সংগ্রহ
            </p>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
              StudyOS কী এবং কেন তৈরি করা হয়েছে?
            </h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-700 leading-relaxed">
            <div className="space-y-1">
              <h2 className="font-bold text-slate-900">StudyOS কী?</h2>
              <p>
                StudyOS একটি বিনামূল্যের প্ল্যাটফর্ম, যেখানে শিক্ষার্থীরা পড়াশোনা পরিকল্পনা, সময় হিসাব, দৈনিক রুটিন ও ব্যক্তিগত উন্নয়নের কাজগুলো একসাথে গুছিয়ে রাখতে পারে।
              </p>
            </div>
            <div className="space-y-1">
              <h2 className="font-bold text-slate-900">কেন তৈরি করা হয়েছে?</h2>
              <p>
                সিলেবাস অগোছালো থাকা, পড়ার সময় বুঝতে না পারা, ধারাবাহিকতা হারিয়ে ফেলা এবং বই বা সহায়তার অভাব—এসব বাস্তব সমস্যা সামলাতে সাহায্য করার জন্য।
              </p>
            </div>
            <div className="sm:col-span-2 pt-1 border-t border-slate-100">
              <p className="text-xs sm:text-sm text-slate-600">
                <strong className="text-slate-800">কারা ব্যবহার করতে পারেন?</strong> স্কুল, কলেজ, মাদ্রাসা, বিশ্ববিদ্যালয় এবং ভর্তি পরীক্ষার প্রস্তুতি নেওয়া যেকোনো শিক্ষার্থী নিজের প্রয়োজন অনুযায়ী এটি ব্যবহার করতে পারেন।
              </p>
            </div>
          </div>

          {/* Part 2: Compact 9 Features Overview */}
          <div className="pt-4 border-t border-slate-100 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-bold text-slate-900">
                StudyOS-এর ৯টি ফিচার এক নজরে
              </h2>
              <a
                href="https://studyosbd.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>Explore the StudyOS App</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {FEATURES.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={feat.name}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2.5"
                  >
                    <div className="w-7 h-7 rounded-lg bg-sky-100 text-teal-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">
                        {idx + 1}. {feat.name}
                      </div>
                      <p className="text-xs text-slate-600 leading-snug mt-0.5">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Part 3: MAIN SECTION — Student Survey */}
        <section
          id="survey"
          className="bg-white border-2 border-sky-200 rounded-2xl p-6 sm:p-10 shadow-sm"
        >
          <div className="mb-8 pb-5 border-b border-slate-100 flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
              <ClipboardList className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                শিক্ষার্থী মতামত সার্ভে (মূল অংশ)
              </h2>
              <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                তোমার নাম ও মোবাইল নম্বর অবশ্যই দাও। বাকি প্রশ্নগুলো ঐচ্ছিক—যতটুকু পারো উত্তর দিয়ে আমাদের StudyOS আরও ভালো করতে সাহায্য করো।
              </p>
            </div>
          </div>

          {mailtoLink ? (
            <div className="py-8 space-y-6">
              <div className="text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  ইমেইল পাঠানোর জন্য প্রস্তুত!
                </h3>
                <p className="text-sm sm:text-base text-slate-700 max-w-lg mx-auto leading-relaxed">
                  তোমার ইমেইল অ্যাপ খুলে <strong>studyosbd@gmail.com</strong> ঠিকানায় পাঠাতে নিচের বাটনে ক্লিক করো। ইমেইল অ্যাপে গিয়ে শুধু <strong>Send</strong> বাটনে চাপ দিলেই সার্ভে জমা হয়ে যাবে।
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={mailtoLink}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white text-sm font-semibold transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>ইমেইল অ্যাপ খুলে পাঠাও</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-semibold cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-teal-600" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'কপি হয়েছে!' : 'উত্তর কপি করো'}</span>
                </button>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-700 whitespace-pre-wrap leading-relaxed max-w-xl mx-auto">
                {formattedSummary}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-sm">
                <a
                  href="https://studyosbd.netlify.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-sky-700 hover:underline"
                >
                  <span>Explore the StudyOS App</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMailtoLink('');
                    setFormattedSummary('');
                    setFormData({
                      name: '',
                      mobile: '',
                      classGrade: '',
                      institution: '',
                      district: '',
                      hasUsed: '',
                      neededFeatures: [],
                      currentManagement: '',
                      biggestProblem: '',
                      favoriteFeatureReason: '',
                      newFeatureWish: '',
                      interestedToUse: '',
                      consent: false,
                    });
                  }}
                  className="text-slate-600 hover:text-slate-900 font-semibold cursor-pointer"
                >
                  নতুন সার্ভে পূরণ করো
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {errorMsg && (
                <div
                  role="alert"
                  className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-2.5"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Required Primary Info: Name & Mobile */}
              <div className="p-5 rounded-xl bg-sky-50/70 border border-sky-200 space-y-4">
                <div className="text-xs font-bold text-sky-800">
                  আবশ্যক তথ্য (Required)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="s-name" className="block text-sm font-semibold text-slate-900 mb-1.5">
                      ১. তোমার নাম *
                    </label>
                    <input
                      id="s-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="তোমার পূর্ণ নাম লিখো"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="s-mobile" className="block text-sm font-semibold text-slate-900 mb-1.5">
                      ২. মোবাইল নম্বর *
                    </label>
                    <input
                      id="s-mobile"
                      type="tel"
                      required
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      placeholder="01XXXXXXXXX"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                </div>
              </div>

              {/* Optional Academic Info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="s-class" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    ৩. শ্রেণি / বর্ষ (ঐচ্ছিক)
                  </label>
                  <input
                    id="s-class"
                    type="text"
                    value={formData.classGrade}
                    onChange={(e) => setFormData({ ...formData, classGrade: e.target.value })}
                    placeholder="যেমন: ১০ম শ্রেণি / এইচএসসি"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div>
                  <label htmlFor="s-inst" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    ৪. প্রতিষ্ঠান (ঐচ্ছিক)
                  </label>
                  <input
                    id="s-inst"
                    type="text"
                    value={formData.institution}
                    onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                    placeholder="স্কুল / কলেজ / বিশ্ববিদ্যালয়"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div>
                  <label htmlFor="s-district" className="block text-sm font-semibold text-slate-800 mb-1.5">
                    ৫. জেলা (ঐচ্ছিক)
                  </label>
                  <input
                    id="s-district"
                    type="text"
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    placeholder="তোমার জেলার নাম"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              </div>

              {/* Prior Usage */}
              <div>
                <p className="text-sm font-semibold text-slate-800 mb-2">
                  ৬. তুমি কি আগে StudyOS ব্যবহার করেছ? (ঐচ্ছিক)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {['হ্যাঁ', 'না', 'নাম শুনেছি, কিন্তু ব্যবহার করিনি'].map((opt) => (
                    <label
                      key={opt}
                      className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer text-sm ${
                        formData.hasUsed === opt
                          ? 'border-sky-600 bg-sky-50 text-slate-900 font-medium'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <input
                        type="radio"
                        name="hasUsed"
                        value={opt}
                        checked={formData.hasUsed === opt}
                        onChange={(e) => setFormData({ ...formData, hasUsed: e.target.value })}
                        className="w-4 h-4 text-sky-600"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Needed Features (Multi-select) */}
              <div>
                <p className="text-sm font-semibold text-slate-800 mb-2">
                  ৭. StudyOS-এর কোন কোন ফিচার তোমার সবচেয়ে বেশি প্রয়োজন? (একাধিক নির্বাচন করা যাবে · ঐচ্ছিক)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {FEATURE_CHOICES.map((feat) => (
                    <label
                      key={feat}
                      className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer text-sm ${
                        formData.neededFeatures.includes(feat)
                          ? 'border-teal-600 bg-teal-50/70 text-slate-900 font-medium'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.neededFeatures.includes(feat)}
                        onChange={() => toggleFeatureChoice(feat)}
                        className="w-4 h-4 text-teal-600 rounded"
                      />
                      <span>{feat}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Current Study Management */}
              <div>
                <label htmlFor="s-manage" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  ৮. বর্তমানে তুমি নিজের পড়াশোনা কীভাবে পরিচালনা করো? (ঐচ্ছিক)
                </label>
                <select
                  id="s-manage"
                  value={formData.currentManagement}
                  onChange={(e) => setFormData({ ...formData, currentManagement: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="">একটি অপশন নির্বাচন করো</option>
                  {MANAGEMENT_METHODS.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              {/* Biggest Challenges */}
              <div>
                <label htmlFor="s-problem" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  ৯. পড়াশোনা গুছিয়ে নিতে বা রুটিন ধরে রাখতে তোমার সবচেয়ে বড় সমস্যা কী? (ঐচ্ছিক)
                </label>
                <textarea
                  id="s-problem"
                  rows={2}
                  value={formData.biggestProblem}
                  onChange={(e) => setFormData({ ...formData, biggestProblem: e.target.value })}
                  placeholder="যেমন: পড়ায় মনোযোগ থাকে না, সিলেবাস শেষ করতে পারি না..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              {/* Most Interesting Feature & Why */}
              <div>
                <label htmlFor="s-fav" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  ১০. StudyOS-এর কোন ফিচারটি তোমার সবচেয়ে আকর্ষণীয় লেগেছে এবং কেন? (ঐচ্ছিক)
                </label>
                <textarea
                  id="s-fav"
                  rows={2}
                  value={formData.favoriteFeatureReason}
                  onChange={(e) => setFormData({ ...formData, favoriteFeatureReason: e.target.value })}
                  placeholder="তোমার মতামত লিখো..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              {/* New Features Wish */}
              <div>
                <label htmlFor="s-wish" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  ১১. StudyOS-এ তুমি নতুন কী ফিচার দেখতে চাও? (ঐচ্ছিক)
                </label>
                <textarea
                  id="s-wish"
                  rows={2}
                  value={formData.newFeatureWish}
                  onChange={(e) => setFormData({ ...formData, newFeatureWish: e.target.value })}
                  placeholder="কোনো নতুন সুবিধা বা পরামর্শ থাকলে লিখো..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              {/* Interested to use StudyOS */}
              <div>
                <p className="text-sm font-semibold text-slate-800 mb-2">
                  ১২. তুমি কি StudyOS ব্যবহার করতে আগ্রহী? (ঐচ্ছিক)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {['হ্যাঁ, অবশ্যই', 'পরে চেষ্টা করব', 'না'].map((opt) => (
                    <label
                      key={opt}
                      className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer text-sm ${
                        formData.interestedToUse === opt
                          ? 'border-sky-600 bg-sky-50 text-slate-900 font-medium'
                          : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <input
                        type="radio"
                        name="interestedToUse"
                        value={opt}
                        checked={formData.interestedToUse === opt}
                        onChange={(e) => setFormData({ ...formData, interestedToUse: e.target.value })}
                        className="w-4 h-4 text-sky-600"
                      />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Consent Checkbox */}
              <label className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.consent}
                  onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                  className="w-4 h-4 text-sky-600 rounded mt-1 shrink-0"
                />
                <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  আমি সম্মতি দিচ্ছি যে, আমার প্রদত্ত তথ্য StudyOS-এর গবেষণা, উন্নয়ন এবং প্রয়োজনীয় যোগাযোগের জন্য ব্যবহৃত হবে। *
                </span>
              </label>

              <div>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-sky-600 to-teal-600 hover:from-sky-700 hover:to-teal-700 text-white text-sm sm:text-base font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <span>ইমেইলে সার্ভে পাঠাও</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </section>
      </main>

      {/* Simple Footer */}
      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>StudyOS · studyosbd@gmail.com</span>
          <a
            href="https://studyosbd.netlify.app"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-700 hover:underline"
          >
            studyosbd.netlify.app
          </a>
        </div>
      </footer>
    </div>
  );
}
