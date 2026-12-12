/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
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
  AlertCircle,
  Mail,
  Copy,
  Check,
  ChevronDown,
  ArrowDown,
  ShieldCheck,
} from 'lucide-react';

interface FeatureGroup {
  groupLabel: string;
  items: {
    index: string;
    name: string;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
  }[];
}

const FEATURE_GROUPS: FeatureGroup[] = [
  {
    groupLabel: 'সময় ও পড়াশোনার পরিকল্পনা',
    items: [
      {
        index: '০১',
        name: 'Study Timer',
        desc: 'পড়তে বসলে কতক্ষণ সত্যিকারের মনোযোগ দিয়ে পড়া হলো তার সঠিক হিসাব রাখা।',
        icon: Clock,
      },
      {
        index: '০২',
        name: 'Syllabus Tracking',
        desc: 'কোন বিষয়ের কোন অধ্যায় শেষ হয়েছে আর কী বাকি আছে তা গুছিয়ে রাখা।',
        icon: Layers,
      },
      {
        index: '০৩',
        name: 'Daily Goals & Routine',
        desc: 'প্রতিদিনের ছোট ছোট পড়ার লক্ষ্য ঠিক করে রুটিন মেনে এগিয়ে যাওয়া।',
        icon: Target,
      },
    ],
  },
  {
    groupLabel: 'ধারাবাহিকতা ও আত্মমূল্যায়ন',
    items: [
      {
        index: '০৪',
        name: 'XP & Streak',
        desc: 'প্রতিদিন অল্প হলেও নিয়মিত পড়ার ধারাবাহিকতা বজায় রাখতে উৎসাহ পাওয়া।',
        icon: Flame,
      },
      {
        index: '০৫',
        name: 'Quiz Zone',
        desc: 'পড়া শেষ করার পর ছোট কুইজের মাধ্যমে নিজের প্রস্তুতি যাচাই করে নেওয়া।',
        icon: HelpCircle,
      },
      {
        index: '০৬',
        name: 'Statistics',
        desc: 'সপ্তাহ বা মাস শেষে নিজের পড়ার সময় ও অগ্রগতির বাস্তব চিত্র দেখা।',
        icon: BarChart3,
      },
    ],
  },
  {
    groupLabel: 'সহশিক্ষা ও শিক্ষার্থী সমাজ',
    items: [
      {
        index: '০৭',
        name: 'Extracurricular Activities',
        desc: 'বিতর্ক, খেলাধুলা, ক্লাব বা ভলান্টিয়ারিংয়ের মতো পড়াশোনার বাইরের কাজ লিখে রাখা।',
        icon: Award,
      },
      {
        index: '০৮',
        name: 'Community',
        desc: 'অন্য শিক্ষার্থীদের সাথে পড়াশোনার অভিজ্ঞতা, কৌশল ও পরামর্শ বিনিময় করা।',
        icon: Users,
      },
      {
        index: '০৯',
        name: 'Book Donation',
        desc: 'নিজের পড়া শেষ হওয়া বই অন্যকে দেওয়া বা প্রয়োজনীয় বইয়ের অনুরোধ করা।',
        icon: BookOpen,
      },
    ],
  },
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

const FAQ_ITEMS = [
  {
    q: '১. StudyOS কী?',
    a: 'StudyOS একটি বিনামূল্যের শিক্ষার্থী উন্নয়ন উদ্যোগ, যেখানে পড়াশোনার পরিকল্পনা, সময় ব্যবস্থাপনা, দৈনিক লক্ষ্য এবং সহশিক্ষা কার্যক্রম একসাথে গুছিয়ে রাখা যায়।',
  },
  {
    q: '২. StudyOS ব্যবহার করতে কি কোনো টাকা লাগে?',
    a: 'না, StudyOS সম্পূর্ণ বিনামূল্যে শিক্ষার্থীদের জন্য তৈরি একটি উদ্যোগ।',
  },
  {
    q: '৩. কারা StudyOS ব্যবহার করতে পারেন?',
    a: 'স্কুল, কলেজ, মাদ্রাসা, বিশ্ববিদ্যালয় এবং বিভিন্ন পরীক্ষার প্রস্তুতি নেওয়া শিক্ষার্থীরা নিজেদের প্রয়োজন অনুযায়ী StudyOS ব্যবহার করতে পারেন।',
  },
  {
    q: '৪. StudyOS-এ কী কী ফিচার রয়েছে?',
    a: 'এতে Study Timer, Syllabus Tracking, Daily Goals & Routine, XP & Streak, Extracurricular Activities, Community, Book Donation, Quiz Zone এবং Statistics-এর মতো সুবিধা রয়েছে।',
  },
  {
    q: '৫. এই সার্ভেটি কেন নেওয়া হচ্ছে?',
    a: 'শিক্ষার্থীরা পড়াশোনা গুছিয়ে নিতে কী কী সমস্যার মুখোমুখি হন এবং StudyOS-এ কোন ফিচারগুলো বেশি প্রয়োজন—তা বোঝার জন্যই এই সার্ভেটি নেওয়া হচ্ছে।',
  },
  {
    q: '৬. সার্ভেটি পূরণ করতে কত সময় লাগে?',
    a: 'সার্ভেটি খুব সংক্ষিপ্ত। সাধারণত ২ থেকে ৩ মিনিটের মধ্যেই এটি পূরণ করা যায়।',
  },
  {
    q: '৭. এই সার্ভেতে অংশগ্রহণ করা কি বাধ্যতামূলক?',
    a: 'একদমই না। এই সার্ভেতে অংশগ্রহণ করা সম্পূর্ণ স্বেচ্ছামূলক। আপনি চাইলে যেকোনো সময় এটি পূরণ করা থেকে বিরত থাকতে পারেন।',
  },
  {
    q: '৮. জমাকৃত তথ্য কীভাবে ব্যবহার করা হবে?',
    a: 'আপনার দেওয়া মতামত কেবল শিক্ষার্থীদের চাহিদা বিশ্লেষণ এবং StudyOS-এর ভবিষ্যৎ উন্নয়নের দিকনির্দেশনা ঠিক করার কাজে ব্যবহার করা হবে।',
  },
  {
    q: '৯. ব্যক্তিগত তথ্য কি সবার সামনে বা অনলাইনে প্রকাশ করা হবে?',
    a: 'না, শিক্ষার্থীর নাম, মোবাইল নম্বর বা কোনো ব্যক্তিগত যোগাযোগের তথ্য কখনোই জনসম্মুখে বা অনলাইনে প্রকাশ করা হবে না।',
  },
  {
    q: '১০. StudyOS-এর ডেভেলপারের সাথে কীভাবে যোগাযোগ করা যাবে?',
    a: 'যেকোনো প্রশ্ন, মতামত বা তথ্য সংশোধনের অনুরোধের জন্য সরাসরি studyosbd@gmail.com ঠিকানায় ইমেইল করতে পারেন।',
  },
];

interface FieldErrors {
  name?: string;
  mobile?: string;
  ageConsentStatus?: string;
  consent?: string;
}

const PROGRESS_WIDTH_CLASSES = [
  'w-0',
  'w-1/12',
  'w-2/12',
  'w-3/12',
  'w-4/12',
  'w-5/12',
  'w-6/12',
  'w-7/12',
  'w-8/12',
  'w-9/12',
  'w-10/12',
  'w-11/12',
  'w-full',
];

const toBanglaDigits = (num: number): string => {
  const map = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(num)
    .split('')
    .map((d) => map[Number(d)] ?? d)
    .join('');
};

/**
 * Renders mixed Bengali + English prose so Bengali segments strictly use Hind Siliguri
 * with zero letter-spacing while English tokens use Inter cleanly.
 */
function MixedText({ text }: { text: string }) {
  const parts = text.split(/([A-Za-z0-9@._-]+(?:\s+[A-Za-z0-9@._-]+)*)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;
        if (/^[A-Za-z0-9@._-\s]+$/.test(part) && /[A-Za-z0-9]/.test(part)) {
          return (
            <span key={idx} className="font-en">
              {part}
            </span>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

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
    ageConsentStatus: '',
    consent: false,
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [mailtoLink, setMailtoLink] = useState('');
  const [formattedSummary, setFormattedSummary] = useState('');
  const [copied, setCopied] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  // Auto-open Privacy Policy if navigated via #privacy-policy link
  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#privacy-policy') {
        setPrivacyOpen(true);
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  // Calculate live survey completion across the 12 core questions + required consent
  const surveyProgress = useMemo(() => {
    const answeredCount = [
      formData.name.trim().length > 0,
      formData.mobile.trim().length > 0,
      formData.classGrade.trim().length > 0,
      formData.institution.trim().length > 0,
      formData.district.trim().length > 0,
      formData.hasUsed.length > 0,
      formData.neededFeatures.length > 0,
      formData.currentManagement.length > 0,
      formData.biggestProblem.trim().length > 0,
      formData.favoriteFeatureReason.trim().length > 0,
      formData.newFeatureWish.trim().length > 0,
      formData.interestedToUse.length > 0,
    ].filter(Boolean).length;

    const requiredCompleted = [
      formData.name.trim().length > 0,
      formData.mobile.replace(/\D/g, '').length >= 10,
      formData.ageConsentStatus.length > 0,
      formData.consent,
    ].filter(Boolean).length;

    const percentage = Math.round((answeredCount / 12) * 100);
    return {
      answeredCount,
      requiredCompleted,
      percentage,
    };
  }, [formData]);

  const openPrivacySection = () => {
    setPrivacyOpen(true);
  };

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
      // Clipboard blocked in some restricted contexts
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = formData.name.trim();
    const trimmedMobile = formData.mobile.trim();
    const digitsOnly = trimmedMobile.replace(/\D/g, '');
    const nextErrors: FieldErrors = {};

    if (!trimmedName) {
      nextErrors.name = 'অনুগ্রহ করে তোমার নাম লেখো।';
    }

    if (!trimmedMobile) {
      nextErrors.mobile = 'অনুগ্রহ করে তোমার মোবাইল নম্বর লেখো (যেমন: 01XXXXXXXXX)।';
    } else if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.mobile = 'অনুগ্রহ করে একটি সঠিক মোবাইল নম্বর দাও (যেমন: 01XXXXXXXXX)।';
    }

    if (!formData.ageConsentStatus) {
      nextErrors.ageConsentStatus = 'বয়স ও অভিভাবকের সম্মতি সংক্রান্ত অপশনটি নির্বাচন করো।';
    }

    if (!formData.consent) {
      nextErrors.consent = 'ফর্ম জমা দেওয়ার আগে সম্মতি বক্সে টিক চিহ্ন দাও।';
    }

    setFieldErrors(nextErrors);

    const firstError =
      nextErrors.name ||
      nextErrors.mobile ||
      nextErrors.ageConsentStatus ||
      nextErrors.consent;

    if (firstError) {
      setErrorMsg(firstError);
      const targetId = nextErrors.name
        ? 's-name'
        : nextErrors.mobile
          ? 's-mobile'
          : nextErrors.ageConsentStatus
            ? 's-age-group'
            : 's-consent';
      const el = document.getElementById(targetId);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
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
      `১৩. বয়স ও অভিভাবকের সম্মতি: ${formData.ageConsentStatus}`,
      '----------------------------------------',
      'সম্মতি: আমি নিশ্চিত করছি যে প্রদত্ত তথ্য আমার জানা মতে সঠিক। StudyOS-এর উন্নয়ন ও শিক্ষার্থীদের মতামত বিশ্লেষণের উদ্দেশ্যে আমার দেওয়া তথ্য সংগ্রহ ও ব্যবহারে সম্মতি দিচ্ছি।',
    ];

    const bodyText = lines.join('\n');
    const subjectText = `New StudyOS Survey Response - ${trimmedName}`;
    const url = `mailto:studyosbd@gmail.com?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyText)}`;

    setFormattedSummary(bodyText);
    setMailtoLink(url);
    setCopied(false);

    // Open user's email application cleanly via temporary anchor
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.className = 'hidden';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    document.getElementById('survey')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const resetForm = () => {
    setMailtoLink('');
    setFormattedSummary('');
    setCopied(false);
    setErrorMsg('');
    setFieldErrors({});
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
      ageConsentStatus: '',
      consent: false,
    });
  };

  const inputBaseClass =
    'font-bn w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#FAF9F6] border text-[15px] leading-[1.65] font-normal text-[#181D27] placeholder:text-[#7E8694] placeholder:font-normal focus:bg-white focus:outline-none focus:border-[#0B615A] focus:ring-3 focus:ring-[#0B615A]/15 transition-colors duration-150';

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#181D27]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-[#F8F6F1] border-b border-[#E6E1D8]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#intro"
            className="font-en-display text-lg sm:text-xl font-bold tracking-tight text-[#181D27] whitespace-nowrap shrink-0"
          >
            StudyOS
          </a>

          {/* Zone 2: Clean single-line text nav links */}
          <nav
            aria-label="প্রাথমিক নেভিগেশন"
            className="font-bn hidden md:flex items-center gap-7 text-[15px] font-medium text-[#4A5260]"
          >
            <a
              href="#intro"
              className="hover:text-[#181D27] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              পরিচিতি
            </a>
            <a
              href="#features"
              className="hover:text-[#181D27] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              ফিচারসমূহ
            </a>
            <a
              href="#survey"
              className="text-[#0B615A] font-semibold hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              সার্ভে ফর্ম
            </a>
            <a
              href="#faq"
              className="hover:text-[#181D27] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              জিজ্ঞাসা
            </a>
            <a
              href="#privacy-policy"
              onClick={openPrivacySection}
              className="hover:text-[#181D27] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              প্রাইভেসি
            </a>
          </nav>

          {/* Zone 3: Single primary action */}
          <a
            href="https://studyosbd.netlify.app"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bn inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-lg bg-[#0B615A] hover:bg-[#084C46] text-white text-sm font-medium leading-[1.4] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>
              <span className="font-en font-semibold">StudyOS</span> অ্যাপ
            </span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-16 space-y-20 sm:space-y-24">
        {/* 1. Editorial Hero Section */}
        <section
          id="intro"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          {/* Left Column: Narrative & Primary CTA */}
          <div className="lg:col-span-7 space-y-6">
            <div className="font-bn flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium leading-[1.6] text-[#0B615A]">
              <span>শিক্ষার্থী উদ্যোগ</span>
              <span aria-hidden="true" className="text-[#B8B1A6]">·</span>
              <span className="text-[#4A5260]">সম্পূর্ণ বিনামূল্যে</span>
              <span aria-hidden="true" className="text-[#B8B1A6]">·</span>
              <span className="text-[#4A5260]">সময় ২–৩ মিনিট</span>
            </div>

            <h1 className="font-bn text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-[#181D27] leading-[1.42] max-w-2xl">
              পড়াশোনা ও প্রতিদিনের অভ্যাস গুছিয়ে নেওয়ার একটি ছোট শিক্ষার্থী উদ্যোগ
            </h1>

            <div className="font-bn space-y-4 text-base sm:text-[17px] font-normal text-[#37404E] leading-[1.82] max-w-2xl">
              <p>
                অনেক সময় আমরা পড়ার রুটিন ঠিক করি, কিন্তু কয়েক দিন পর তাল হারিয়ে ফেলি। কোন অধ্যায় শেষ হলো, দিনে আসলে কতক্ষণ মনোযোগ দিয়ে পড়লাম, কিংবা পড়ার বাইরের সহশিক্ষা কাজগুলো কীভাবে সাজিয়ে রাখব—এই বাস্তব সমস্যাগুলো থেকেই{' '}
                <strong className="font-en font-bold text-[#181D27]">StudyOS</strong> তৈরি করার চিন্তা আসে।
              </p>
              <p>
                স্কুল, কলেজ, মাদ্রাসা বা বিশ্ববিদ্যালয়ের যেকোনো শিক্ষার্থী নিজের পড়াশোনা গুছিয়ে নিতে, নিয়মিত অভ্যাস গড়ে তুলতে এবং প্রয়োজনীয় বই একে অপরের সাথে শেয়ার করতে এটি বিনামূল্যে ব্যবহার করতে পারেন। শিক্ষার্থীদের প্রকৃত চাহিদা বুঝতে এই সংক্ষিপ্ত সার্ভেটি আয়োজন করা হয়েছে।
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-5">
              <a
                href="#survey"
                className="font-bn inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-lg bg-[#0B615A] hover:bg-[#084C46] text-white text-[15px] sm:text-base font-semibold leading-[1.5] transition-colors duration-150 whitespace-nowrap shrink-0 shadow-[0_1px_2px_rgba(11,97,90,0.2)]"
              >
                <span>সার্ভে শুরু করুন</span>
                <ArrowDown className="w-4 h-4 shrink-0" />
              </a>

              <a
                href="https://studyosbd.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bn inline-flex items-center gap-1.5 min-h-[44px] px-1 text-[15px] font-medium text-[#181D27] hover:text-[#0B615A] underline underline-offset-4 decoration-[#C8C2B8] hover:decoration-[#0B615A] leading-[1.5] transition-colors whitespace-nowrap shrink-0"
              >
                <span>
                  মূল <span className="font-en font-semibold">StudyOS</span> অ্যাপ দেখুন
                </span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>

          {/* Right Column: Subtle Editorial Study Planner Schematic */}
          <div className="lg:col-span-5">
            <figure
              aria-label="StudyOS দৈনিক পড়াশোনা ও পরিকল্পনা কাঠামোর একটি সরল চিত্র"
              className="bg-white border border-[#E6E1D8] rounded-xl p-5 sm:p-6 shadow-[0_1px_2px_rgba(24,29,39,0.03),0_10px_30px_-16px_rgba(24,29,39,0.08)]"
            >
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#EFECE6]">
                <div>
                  <p className="font-en-display text-xs font-semibold tracking-wider uppercase text-[#6D7583]">
                    Study Notebook
                  </p>
                  <p className="font-bn text-[15px] font-semibold text-[#181D27] leading-[1.5] mt-0.5">
                    দৈনিক পড়াশোনার কাঠামো
                  </p>
                </div>
                <span className="font-bn text-[13px] font-medium text-[#0B615A] leading-[1.5] shrink-0">
                  ব্যক্তিগত পরিকল্পনা
                </span>
              </div>

              <div className="divide-y divide-[#EFECE6]">
                <div className="py-3.5 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#0B615A] shrink-0 mt-1" />
                    <div>
                      <p className="font-bn text-sm font-semibold text-[#181D27] leading-[1.55]">
                        মনোযোগের সময় (<span className="font-en">Study Timer</span>)
                      </p>
                      <p className="font-bn text-[13px] font-normal text-[#525A68] leading-[1.7] mt-0.5">
                        একটানা পড়ার সেশন ও বিরতি হিসাব
                      </p>
                    </div>
                  </div>
                  <span className="font-bn text-[13px] font-medium text-[#4A5260] leading-[1.5] shrink-0">
                    ২৫ মি. সেশন
                  </span>
                </div>

                <div className="py-3.5 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Layers className="w-4 h-4 text-[#0B615A] shrink-0 mt-1" />
                    <div>
                      <p className="font-bn text-sm font-semibold text-[#181D27] leading-[1.55]">
                        সিলেবাস তালিকা (<span className="font-en">Syllabus</span>)
                      </p>
                      <p className="font-bn text-[13px] font-normal text-[#525A68] leading-[1.7] mt-0.5">
                        অধ্যায়ভিত্তিক সম্পন্ন ও বাকি কাজ
                      </p>
                    </div>
                  </div>
                  <span className="font-bn text-[13px] font-medium text-[#0B615A] leading-[1.5] shrink-0">
                    গুছানো ট্র্যাকিং
                  </span>
                </div>

                <div className="py-3.5 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Target className="w-4 h-4 text-[#0B615A] shrink-0 mt-1" />
                    <div>
                      <p className="font-bn text-sm font-semibold text-[#181D27] leading-[1.55]">
                        আজকের লক্ষ্য (<span className="font-en">Daily Goals</span>)
                      </p>
                      <p className="font-bn text-[13px] font-normal text-[#525A68] leading-[1.7] mt-0.5">
                        প্রতিদিনের ছোট ও বাস্তবসম্মত রুটিন
                      </p>
                    </div>
                  </div>
                  <span className="font-bn text-[13px] font-medium text-[#4A5260] leading-[1.5] shrink-0">
                    নিয়মিত অভ্যাস
                  </span>
                </div>

                <div className="font-bn pt-3.5 flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#525A68] leading-[1.6]">
                  <span>সহশিক্ষা · কুইজ · বই বিনিময়</span>
                  <span className="font-medium text-[#181D27]">সব এক জায়গায়</span>
                </div>
              </div>
            </figure>
          </div>
        </section>

        {/* 2. Balanced Editorial Feature Presentation */}
        <section id="features" className="pt-14 border-t border-[#E6E1D8] space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-xl space-y-2">
              <p className="font-bn text-sm font-medium text-[#0B615A] leading-[1.6]">
                প্ল্যাটফর্মের মূল অংশসমূহ
              </p>
              <h2 className="font-bn text-2xl sm:text-[30px] font-semibold text-[#181D27] leading-[1.4]">
                <span className="font-en-display">StudyOS</span>-এ যা যা রয়েছে
              </h2>
              <p className="font-bn text-[15px] sm:text-base font-normal text-[#4A5260] leading-[1.8]">
                ছাত্রজীবনের পড়াশোনা, অভ্যাস ও পারস্পরিক সহযোগিতা সহজ করার জন্য তৈরি ৯টি প্রয়োজনীয় অংশ।
              </p>
            </div>
            <a
              href="https://studyosbd.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bn inline-flex items-center gap-1.5 text-[15px] font-medium text-[#0B615A] hover:text-[#084C46] hover:underline underline-offset-4 leading-[1.5] whitespace-nowrap shrink-0"
            >
              <span>
                <span className="font-en font-semibold">StudyOS</span> অ্যাপ ঘুরে দেখুন
              </span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>

          <div className="space-y-8">
            {FEATURE_GROUPS.map((group) => (
              <div
                key={group.groupLabel}
                className="border-t border-[#E6E1D8] pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8"
              >
                <div className="lg:col-span-3">
                  <h3 className="font-bn text-[15px] font-semibold text-[#181D27] leading-[1.55]">
                    {group.groupLabel}
                  </h3>
                </div>

                <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
                  {group.items.map((feat) => {
                    const Icon = feat.icon;
                    return (
                      <div key={feat.name} className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <Icon className="w-4 h-4 text-[#0B615A] shrink-0" />
                            <h4 className="font-en-display text-[15px] font-semibold text-[#181D27] leading-[1.4]">
                              {feat.name}
                            </h4>
                          </div>
                          <span className="font-bn text-sm font-medium text-[#525A68] leading-[1.4] shrink-0">
                            {feat.index}
                          </span>
                        </div>
                        <p className="font-bn text-sm sm:text-[15px] font-normal text-[#4A5260] leading-[1.78]">
                          {feat.desc}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. MAIN FOCUS — Refined Survey Sheet */}
        <section
          id="survey"
          className="bg-white border border-[#E6E1D8] rounded-xl shadow-[0_1px_3px_rgba(24,29,39,0.03),0_16px_40px_-20px_rgba(24,29,39,0.08)] overflow-hidden"
        >
          {/* Survey Header & Live Progress Track */}
          <div className="px-5 sm:px-10 pt-7 sm:pt-10 pb-6 border-b border-[#EFECE6] space-y-5">
            <div className="space-y-2.5 max-w-2xl">
              <p className="font-bn text-sm font-medium text-[#0B615A] leading-[1.6]">
                মূল অংশ · শিক্ষার্থী মতামত ফর্ম
              </p>
              <h2 className="font-bn text-2xl sm:text-[30px] font-semibold text-[#181D27] leading-[1.4]">
                আপনার মতামত আমাদের জানান
              </h2>
              <p className="font-bn text-[15px] font-normal text-[#4A5260] leading-[1.8]">
                এই সার্ভেতে অংশগ্রহণ সম্পূর্ণ স্বেচ্ছামূলক। আপনার অভিজ্ঞতা ও পরামর্শ{' '}
                <span className="font-en font-medium text-[#181D27]">StudyOS</span>-কে শিক্ষার্থীদের জন্য আরও কার্যকর ও সহজ করতে সাহায্য করবে। এখানে পাসওয়ার্ড বা জাতীয় পরিচয়পত্রের মতো সংবেদনশীল তথ্য চাওয়া হয় না।
              </p>
            </div>

            {!mailtoLink && (
              <div className="pt-1 space-y-2">
                <div className="font-bn flex flex-wrap items-center justify-between gap-2 text-[13px] sm:text-sm leading-[1.6]">
                  <span className="font-medium text-[#4A5260]">
                    উত্তর দেওয়া হয়েছে:{' '}
                    <strong className="font-semibold text-[#181D27]">
                      {toBanglaDigits(surveyProgress.answeredCount)} / ১২ টি প্রশ্ন
                    </strong>
                  </span>
                  <span className="font-normal text-[#525A68]">
                    আবশ্যক অংশ: {toBanglaDigits(surveyProgress.requiredCompleted)} / ৪
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={surveyProgress.percentage}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="সার্ভে পূরণের অগ্রগতি"
                  className="h-1.5 w-full bg-[#EFECE6] rounded-full overflow-hidden"
                >
                  <div
                    className={`h-full bg-[#0B615A] ${
                      PROGRESS_WIDTH_CLASSES[surveyProgress.answeredCount] ?? 'w-0'
                    }`}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="p-5 sm:p-10">
            {mailtoLink ? (
              /* Honest Mailto Handoff State (Never fakes delivery) */
              <div className="space-y-6 max-w-3xl">
                <div className="p-5 sm:p-6 rounded-xl bg-[#EFF6F5] border border-[#C9E0DD] space-y-2.5">
                  <div className="font-bn flex items-center gap-2 text-sm font-semibold text-[#0B615A] leading-[1.5]">
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>পরবর্তী ধাপ: ইমেইল অ্যাপ থেকে পাঠান</span>
                  </div>
                  <h3 className="font-bn text-lg sm:text-xl font-semibold text-[#181D27] leading-[1.45]">
                    আপনার উত্তরগুলো ইমেইলের জন্য প্রস্তুত করা হয়েছে
                  </h3>
                  <p className="font-bn text-[15px] font-normal text-[#37404E] leading-[1.8]">
                    আপনার ডিভাইসের ইমেইল অ্যাপ খোলার অনুরোধ করা হয়েছে—সার্ভেটি এখনো পাঠানো সম্পন্ন হয়নি। অনুগ্রহ করে ইমেইল অ্যাপে গিয়ে{' '}
                    <strong className="font-en font-semibold text-[#181D27]">studyosbd@gmail.com</strong> ঠিকানায়{' '}
                    <strong className="font-en font-semibold text-[#181D27]">Send</strong> বাটনে ক্লিক করে উত্তরগুলো পাঠিয়ে দিন।
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoLink}
                    className="font-bn inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0B615A] hover:bg-[#084C46] text-white text-[15px] font-semibold leading-[1.5] transition-colors duration-150"
                  >
                    <Mail className="w-4 h-4 shrink-0" />
                    <span>
                      ইমেইল অ্যাপ খুলুন (<span className="font-en">Send via Email</span>)
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="font-bn inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#D6D0C6] hover:bg-[#FAF9F6] text-[#181D27] text-[15px] font-medium leading-[1.5] cursor-pointer transition-colors duration-150"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-[#0B615A] shrink-0" />
                    ) : (
                      <Copy className="w-4 h-4 text-[#525A68] shrink-0" />
                    )}
                    <span>{copied ? 'উত্তর কপি হয়েছে' : 'সব উত্তর কপি করুন'}</span>
                  </button>
                </div>

                <p className="font-bn text-sm font-normal text-[#525A68] leading-[1.75]">
                  যদি আপনার ব্রাউজার বা ফোনে ইমেইল অ্যাপ স্বয়ংক্রিয়ভাবে না খোলে, তবে উপরের{' '}
                  <strong className="font-semibold text-[#181D27]">"সব উত্তর কপি করুন"</strong> বাটনে ক্লিক করে সরাসরি{' '}
                  <span className="font-en">Gmail</span> বা যেকোনো ইমেইল থেকে{' '}
                  <strong className="font-en font-semibold text-[#181D27]">studyosbd@gmail.com</strong> ঠিকানায় পাঠাতে পারেন।
                </p>

                <div className="space-y-2">
                  <p className="font-bn text-sm font-medium text-[#4A5260] leading-[1.6]">
                    প্রস্তুতকৃত উত্তরসমূহের বিবরণ:
                  </p>
                  <div className="font-bn bg-[#FAF9F6] border border-[#E6E1D8] rounded-lg p-4 sm:p-5 text-sm font-normal text-[#37404E] whitespace-pre-wrap leading-[1.8]">
                    {formattedSummary}
                  </div>
                </div>

                <div className="font-bn pt-2 flex flex-wrap items-center gap-6 text-[15px] border-t border-[#EFECE6]">
                  <button
                    type="button"
                    onClick={() => setMailtoLink('')}
                    className="font-semibold text-[#0B615A] hover:underline underline-offset-4 cursor-pointer py-2"
                  >
                    উত্তর পরিবর্তন করুন
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-[#4A5260] hover:text-[#181D27] font-medium cursor-pointer py-2"
                  >
                    নতুন ফর্ম শুরু করুন
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10" noValidate>
                {errorMsg && (
                  <div
                    role="alert"
                    className="font-bn p-4 rounded-lg bg-[#FDF3F2] border border-[#F2C7C2] text-[#8E2A22] text-[15px] font-normal leading-[1.7] flex items-start gap-2.5"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#B9382C]" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Chapter 1: Student Info */}
                <fieldset className="space-y-5">
                  <legend className="font-bn text-sm font-semibold text-[#0B615A] leading-[1.6]">
                    ১ম অংশ · প্রাথমিক পরিচিতি
                  </legend>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="s-name"
                        className="font-bn block text-[15px] font-medium text-[#181D27] leading-[1.6] mb-1.5"
                      >
                        ১. তোমার নাম <span className="text-[#B9382C]">*</span>
                      </label>
                      <input
                        id="s-name"
                        type="text"
                        required
                        aria-invalid={Boolean(fieldErrors.name)}
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (fieldErrors.name) {
                            setFieldErrors({ ...fieldErrors, name: undefined });
                          }
                        }}
                        placeholder="তোমার পূর্ণ নাম লেখো"
                        className={`${inputBaseClass} ${
                          fieldErrors.name
                            ? 'border-[#C94A3E] bg-[#FDF9F8]'
                            : 'border-[#D6D0C6]'
                        }`}
                      />
                      {fieldErrors.name && (
                        <p className="font-bn mt-1.5 text-[13px] font-normal text-[#B9382C] leading-[1.6]">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="s-mobile"
                        className="font-bn block text-[15px] font-medium text-[#181D27] leading-[1.6] mb-1.5"
                      >
                        ২. মোবাইল নম্বর <span className="text-[#B9382C]">*</span>
                      </label>
                      <input
                        id="s-mobile"
                        type="tel"
                        required
                        aria-invalid={Boolean(fieldErrors.mobile)}
                        value={formData.mobile}
                        onChange={(e) => {
                          setFormData({ ...formData, mobile: e.target.value });
                          if (fieldErrors.mobile) {
                            setFieldErrors({ ...fieldErrors, mobile: undefined });
                          }
                        }}
                        placeholder="01XXXXXXXXX"
                        className={`font-en w-full min-h-[44px] px-3.5 py-2.5 rounded-lg bg-[#FAF9F6] border text-[15px] leading-[1.65] font-normal text-[#181D27] placeholder:font-en placeholder:text-[#7E8694] focus:bg-white focus:outline-none focus:border-[#0B615A] focus:ring-3 focus:ring-[#0B615A]/15 transition-colors duration-150 ${
                          fieldErrors.mobile
                            ? 'border-[#C94A3E] bg-[#FDF9F8]'
                            : 'border-[#D6D0C6]'
                        }`}
                      />
                      {fieldErrors.mobile && (
                        <p className="font-bn mt-1.5 text-[13px] font-normal text-[#B9382C] leading-[1.6]">
                          {fieldErrors.mobile}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label
                        htmlFor="s-class"
                        className="font-bn block text-[15px] font-medium text-[#181D27] leading-[1.6] mb-1.5"
                      >
                        ৩. শ্রেণি / বর্ষ{' '}
                        <span className="text-[13px] font-normal text-[#646C79]">(ঐচ্ছিক)</span>
                      </label>
                      <input
                        id="s-class"
                        type="text"
                        value={formData.classGrade}
                        onChange={(e) => setFormData({ ...formData, classGrade: e.target.value })}
                        placeholder="যেমন: ১০ম শ্রেণি / এইচএসসি"
                        className={`${inputBaseClass} border-[#D6D0C6]`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="s-inst"
                        className="font-bn block text-[15px] font-medium text-[#181D27] leading-[1.6] mb-1.5"
                      >
                        ৪. প্রতিষ্ঠান{' '}
                        <span className="text-[13px] font-normal text-[#646C79]">(ঐচ্ছিক)</span>
                      </label>
                      <input
                        id="s-inst"
                        type="text"
                        value={formData.institution}
                        onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                        placeholder="স্কুল / কলেজ / বিশ্ববিদ্যালয়"
                        className={`${inputBaseClass} border-[#D6D0C6]`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="s-district"
                        className="font-bn block text-[15px] font-medium text-[#181D27] leading-[1.6] mb-1.5"
                      >
                        ৫. জেলা{' '}
                        <span className="text-[13px] font-normal text-[#646C79]">(ঐচ্ছিক)</span>
                      </label>
                      <input
                        id="s-district"
                        type="text"
                        value={formData.district}
                        onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                        placeholder="তোমার জেলার নাম"
                        className={`${inputBaseClass} border-[#D6D0C6]`}
                      />
                    </div>
                  </div>
                </fieldset>

                <hr className="border-[#EFECE6]" />

                {/* Chapter 2: Study Habits & StudyOS Feedback */}
                <fieldset className="space-y-7">
                  <legend className="font-bn text-sm font-semibold text-[#0B615A] leading-[1.6]">
                    ২য় অংশ · পড়াশোনা ও <span className="font-en">StudyOS</span> সম্পর্কিত মতামত{' '}
                    <span className="font-normal text-[#646C79]">(ঐচ্ছিক)</span>
                  </legend>

                  <div>
                    <p className="font-bn text-[15px] font-medium text-[#181D27] leading-[1.6] mb-3">
                      ৬. তুমি কি আগে <span className="font-en">StudyOS</span> ব্যবহার করেছ?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {['হ্যাঁ', 'না', 'নাম শুনেছি, কিন্তু ব্যবহার করিনি'].map((opt) => {
                        const checked = formData.hasUsed === opt;
                        return (
                          <label
                            key={opt}
                            className={`font-bn flex items-center gap-2.5 min-h-[46px] px-3.5 py-2.5 rounded-lg border cursor-pointer text-[15px] leading-[1.6] transition-colors duration-150 ${
                              checked
                                ? 'border-[#0B615A] bg-[#EFF6F5] text-[#181D27] font-medium'
                                : 'border-[#E2DDD4] bg-[#FAF9F6] hover:border-[#C8C2B8] hover:bg-white text-[#37404E] font-normal'
                            }`}
                          >
                            <input
                              type="radio"
                              name="hasUsed"
                              value={opt}
                              checked={checked}
                              onChange={(e) => setFormData({ ...formData, hasUsed: e.target.value })}
                              className="w-4 h-4 accent-[#0B615A] shrink-0"
                            />
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="font-bn text-[15px] font-medium text-[#181D27] leading-[1.6] mb-3">
                      ৭. <span className="font-en">StudyOS</span>-এর কোন কোন ফিচার তোমার সবচেয়ে বেশি প্রয়োজন?{' '}
                      <span className="text-[13px] font-normal text-[#646C79]">
                        (একাধিক নির্বাচন করা যাবে)
                      </span>
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                      {FEATURE_CHOICES.map((feat) => {
                        const checked = formData.neededFeatures.includes(feat);
                        return (
                          <label
                            key={feat}
                            className={`font-en flex items-center gap-2.5 min-h-[44px] px-3.5 py-2.5 rounded-lg border cursor-pointer text-sm leading-[1.5] transition-colors duration-150 ${
                              checked
                                ? 'border-[#0B615A] bg-[#EFF6F5] text-[#181D27] font-semibold'
                                : 'border-[#E2DDD4] bg-[#FAF9F6] hover:border-[#C8C2B8] hover:bg-white text-[#37404E] font-medium'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleFeatureChoice(feat)}
                              className="w-4 h-4 accent-[#0B615A] rounded shrink-0"
                            />
                            <span>{feat}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="s-manage"
                      className="font-bn block text-[15px] font-medium text-[#181D27] leading-[1.6] mb-1.5"
                    >
                      ৮. বর্তমানে তুমি নিজের পড়াশোনা কীভাবে পরিচালনা করো?
                    </label>
                    <select
                      id="s-manage"
                      value={formData.currentManagement}
                      onChange={(e) => setFormData({ ...formData, currentManagement: e.target.value })}
                      className={`${inputBaseClass} border-[#D6D0C6]`}
                    >
                      <option value="">একটি অপশন নির্বাচন করো</option>
                      {MANAGEMENT_METHODS.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-6">
                    <div>
                      <label
                        htmlFor="s-problem"
                        className="font-bn block text-[15px] font-medium text-[#181D27] leading-[1.6] mb-1.5"
                      >
                        ৯. পড়াশোনা গুছিয়ে নিতে বা রুটিন ধরে রাখতে তোমার সবচেয়ে বড় সমস্যা কী?
                      </label>
                      <textarea
                        id="s-problem"
                        rows={3}
                        value={formData.biggestProblem}
                        onChange={(e) => setFormData({ ...formData, biggestProblem: e.target.value })}
                        placeholder="যেমন: পড়ায় মনোযোগ থাকে না, সিলেবাস শেষ করতে পারি না..."
                        className={`${inputBaseClass} border-[#D6D0C6] resize-y`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="s-fav"
                        className="font-bn block text-[15px] font-medium text-[#181D27] leading-[1.6] mb-1.5"
                      >
                        ১০. <span className="font-en">StudyOS</span>-এর কোন ফিচারটি তোমার সবচেয়ে আকর্ষণীয় লেগেছে এবং কেন?
                      </label>
                      <textarea
                        id="s-fav"
                        rows={3}
                        value={formData.favoriteFeatureReason}
                        onChange={(e) =>
                          setFormData({ ...formData, favoriteFeatureReason: e.target.value })
                        }
                        placeholder="তোমার মতামত লেখো..."
                        className={`${inputBaseClass} border-[#D6D0C6] resize-y`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="s-wish"
                        className="font-bn block text-[15px] font-medium text-[#181D27] leading-[1.6] mb-1.5"
                      >
                        ১১. <span className="font-en">StudyOS</span>-এ তুমি নতুন কী ফিচার দেখতে চাও?
                      </label>
                      <textarea
                        id="s-wish"
                        rows={3}
                        value={formData.newFeatureWish}
                        onChange={(e) => setFormData({ ...formData, newFeatureWish: e.target.value })}
                        placeholder="কোনো নতুন সুবিধা বা পরামর্শ থাকলে লেখো..."
                        className={`${inputBaseClass} border-[#D6D0C6] resize-y`}
                      />
                    </div>
                  </div>

                  <div>
                    <p className="font-bn text-[15px] font-medium text-[#181D27] leading-[1.6] mb-3">
                      ১২. তুমি কি <span className="font-en">StudyOS</span> ব্যবহার করতে আগ্রহী?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {['হ্যাঁ, অবশ্যই', 'পরে চেষ্টা করব', 'না'].map((opt) => {
                        const checked = formData.interestedToUse === opt;
                        return (
                          <label
                            key={opt}
                            className={`font-bn flex items-center gap-2.5 min-h-[46px] px-3.5 py-2.5 rounded-lg border cursor-pointer text-[15px] leading-[1.6] transition-colors duration-150 ${
                              checked
                                ? 'border-[#0B615A] bg-[#EFF6F5] text-[#181D27] font-medium'
                                : 'border-[#E2DDD4] bg-[#FAF9F6] hover:border-[#C8C2B8] hover:bg-white text-[#37404E] font-normal'
                            }`}
                          >
                            <input
                              type="radio"
                              name="interestedToUse"
                              value={opt}
                              checked={checked}
                              onChange={(e) =>
                                setFormData({ ...formData, interestedToUse: e.target.value })
                              }
                              className="w-4 h-4 accent-[#0B615A] shrink-0"
                            />
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </fieldset>

                <hr className="border-[#EFECE6]" />

                {/* Chapter 3: Age, Guardian Consent & Submission */}
                <div className="space-y-6">
                  <div
                    id="s-age-group"
                    className={`p-5 rounded-xl bg-[#FAF9F6] border space-y-3.5 ${
                      fieldErrors.ageConsentStatus ? 'border-[#C94A3E]' : 'border-[#E6E1D8]'
                    }`}
                  >
                    <div>
                      <p className="font-bn text-[15px] font-medium text-[#181D27] leading-[1.6]">
                        বয়স ও অভিভাবকের সম্মতি <span className="text-[#B9382C]">*</span>
                      </p>
                      <p className="font-bn text-sm font-normal text-[#4A5260] mt-1 leading-[1.75]">
                        তোমার বয়স ১৮ বছরের কম হলে, কোনো ব্যক্তিগত তথ্য দেওয়ার আগে অনুগ্রহ করে মা-বাবা বা অভিভাবকের অনুমতি নাও।
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {[
                        'আমার বয়স ১৮ বছর বা তার বেশি।',
                        'আমার বয়স ১৮ বছরের কম এবং আমি অভিভাবকের অনুমতি নিয়ে তথ্য দিচ্ছি।',
                      ].map((option) => {
                        const checked = formData.ageConsentStatus === option;
                        return (
                          <label
                            key={option}
                            className={`font-bn flex items-start gap-3 min-h-[46px] p-3.5 rounded-lg border cursor-pointer text-sm sm:text-[15px] leading-[1.7] transition-colors duration-150 ${
                              checked
                                ? 'border-[#0B615A] bg-white text-[#181D27] font-medium'
                                : 'border-[#E2DDD4] bg-white hover:border-[#C8C2B8] text-[#37404E] font-normal'
                            }`}
                          >
                            <input
                              type="radio"
                              name="ageConsentStatus"
                              value={option}
                              checked={checked}
                              onChange={(e) => {
                                setFormData({ ...formData, ageConsentStatus: e.target.value });
                                if (fieldErrors.ageConsentStatus) {
                                  setFieldErrors({ ...fieldErrors, ageConsentStatus: undefined });
                                }
                              }}
                              className="w-4 h-4 accent-[#0B615A] mt-1 shrink-0"
                            />
                            <span>{option}</span>
                          </label>
                        );
                      })}
                    </div>
                    {fieldErrors.ageConsentStatus && (
                      <p className="font-bn text-[13px] font-normal text-[#B9382C] leading-[1.6]">
                        {fieldErrors.ageConsentStatus}
                      </p>
                    )}
                  </div>

                  <div id="s-consent" className="space-y-2.5">
                    <label
                      className={`font-bn flex items-start gap-3.5 p-4 sm:p-5 rounded-xl border cursor-pointer transition-colors duration-150 ${
                        formData.consent
                          ? 'bg-[#EFF6F5] border-[#0B615A]'
                          : fieldErrors.consent
                            ? 'bg-[#FDF9F8] border-[#C94A3E]'
                            : 'bg-[#FAF9F6] border-[#E2DDD4] hover:border-[#C8C2B8]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.consent}
                        onChange={(e) => {
                          setFormData({ ...formData, consent: e.target.checked });
                          if (fieldErrors.consent) {
                            setFieldErrors({ ...fieldErrors, consent: undefined });
                          }
                        }}
                        className="w-4 h-4 accent-[#0B615A] rounded mt-1 shrink-0"
                      />
                      <span className="text-sm sm:text-[15px] font-normal text-[#181D27] leading-[1.78]">
                        আমি নিশ্চিত করছি যে প্রদত্ত তথ্য আমার জানা মতে সঠিক।{' '}
                        <span className="font-en">StudyOS</span>-এর উন্নয়ন ও শিক্ষার্থীদের মতামত বিশ্লেষণের উদ্দেশ্যে আমার দেওয়া তথ্য সংগ্রহ ও ব্যবহারে সম্মতি দিচ্ছি।{' '}
                        <span className="text-[#B9382C] font-semibold">*</span>
                      </span>
                    </label>
                    {fieldErrors.consent && (
                      <p className="font-bn text-[13px] font-normal text-[#B9382C] leading-[1.6]">
                        {fieldErrors.consent}
                      </p>
                    )}

                    <p className="font-bn text-sm font-normal text-[#4A5260] leading-[1.75]">
                      এই সার্ভেতে অংশগ্রহণ সম্পূর্ণ স্বেচ্ছামূলক। বিস্তারিত জানতে{' '}
                      <a
                        href="#privacy-policy"
                        onClick={openPrivacySection}
                        className="text-[#0B615A] font-medium underline underline-offset-2 hover:text-[#084C46]"
                      >
                        প্রাইভেসি পলিসি (<span className="font-en">Privacy Policy</span>)
                      </a>{' '}
                      পড়ে দেখতে পারো।
                    </p>
                  </div>

                  <div className="pt-2 space-y-2.5">
                    <button
                      type="submit"
                      className="font-bn w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-lg bg-[#0B615A] hover:bg-[#084C46] text-white text-[15px] sm:text-base font-semibold leading-[1.5] inline-flex items-center justify-center gap-2 cursor-pointer transition-colors duration-150 shadow-[0_1px_2px_rgba(11,97,90,0.2)]"
                    >
                      <Mail className="w-4 h-4 shrink-0" />
                      <span>ইমেইল অ্যাপে সার্ভে পাঠাও</span>
                    </button>
                    <p className="font-bn text-[13px] sm:text-sm font-normal text-[#525A68] leading-[1.7]">
                      সাবমিট করলে আপনার ইমেইল অ্যাপ খুলবে এবং{' '}
                      <strong className="font-en font-semibold text-[#181D27]">studyosbd@gmail.com</strong>-এ পাঠানোর জন্য সব উত্তর প্রস্তুত থাকবে।
                    </p>
                  </div>
                </div>
              </form>
            )}
          </div>
        </section>

        {/* 4. Trust & Details — FAQ Section */}
        <section
          id="faq"
          className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
        >
          <div className="lg:col-span-4 space-y-3">
            <p className="font-bn text-sm font-medium text-[#0B615A] leading-[1.6]">
              তথ্য ও সহায়তা
            </p>
            <h2 className="font-bn text-2xl font-semibold text-[#181D27] leading-[1.4]">
              সাধারণ জিজ্ঞাসা (<span className="font-en-display">FAQ</span>)
            </h2>
            <p className="font-bn text-[15px] font-normal text-[#4A5260] leading-[1.8]">
              <span className="font-en">StudyOS</span> উদ্যোগ এবং এই সার্ভে সম্পর্কিত সাধারণ প্রশ্নগুলোর সংক্ষিপ্ত উত্তর।
            </p>
            <div className="pt-2 space-y-1">
              <p className="font-bn text-sm font-normal text-[#525A68] leading-[1.6]">
                সরাসরি যোগাযোগের ইমেইল:
              </p>
              <a
                href="mailto:studyosbd@gmail.com"
                className="font-en inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#0B615A] hover:underline underline-offset-4"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>studyosbd@gmail.com</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-8 border-t border-b border-[#E6E1D8] divide-y divide-[#E6E1D8]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="font-bn w-full min-h-[50px] py-4 text-left flex items-center justify-between gap-4 hover:text-[#0B615A] cursor-pointer transition-colors duration-150"
                  >
                    <span className="text-[15px] sm:text-base font-medium text-[#181D27] leading-[1.6]">
                      <MixedText text={item.q} />
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#646C79] shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#0B615A]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="font-bn pb-5 pr-4 sm:pr-8 text-[15px] font-normal text-[#37404E] leading-[1.82]">
                      <MixedText text={item.a} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. Privacy Policy Section */}
        <section
          id="privacy-policy"
          className="border border-[#E6E1D8] rounded-xl bg-white overflow-hidden"
        >
          <button
            type="button"
            aria-expanded={privacyOpen}
            onClick={() => setPrivacyOpen((o) => !o)}
            className="w-full px-5 sm:px-8 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FAF9F6] cursor-pointer transition-colors duration-150"
          >
            <div className="flex items-start gap-3.5">
              <ShieldCheck className="w-5 h-5 text-[#0B615A] shrink-0 mt-1" />
              <div>
                <h2 className="font-bn text-lg sm:text-xl font-semibold text-[#181D27] leading-[1.45]">
                  প্রাইভেসি পলিসি (<span className="font-en-display">Privacy Policy</span>)
                </h2>
                <p className="font-bn text-sm font-normal text-[#4A5260] leading-[1.7] mt-0.5">
                  শিক্ষার্থীদের তথ্য সংগ্রহ, ব্যবহার ও সুরক্ষার স্বচ্ছ নীতিমালা পড়তে ক্লিক করুন।
                </p>
              </div>
            </div>
            <ChevronDown
              className={`w-5 h-5 text-[#646C79] shrink-0 transition-transform duration-150 ${
                privacyOpen ? 'rotate-180 text-[#0B615A]' : ''
              }`}
            />
          </button>

          {privacyOpen && (
            <div className="font-bn px-5 sm:px-8 pb-8 pt-6 border-t border-[#EFECE6] grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 text-[15px] font-normal text-[#37404E] leading-[1.82]">
              <div>
                <h3 className="font-semibold text-[#181D27] leading-[1.55] mb-1.5">
                  ১. এই সার্ভেতে কী কী তথ্য সংগ্রহ করা হয়?
                </h3>
                <p>
                  এই ফর্মে শিক্ষার্থীর নাম, মোবাইল নম্বর এবং ঐচ্ছিকভাবে শ্রেণি বা বর্ষ, শিক্ষা প্রতিষ্ঠানের নাম, জেলা ও পড়াশোনা সম্পর্কিত মতামত সংগ্রহ করা হয়। এখানে পাসওয়ার্ড, জাতীয় পরিচয়পত্র (<span className="font-en">NID</span>) বা অন্য কোনো অপ্রয়োজনীয় সংবেদনশীল তথ্য চাওয়া হয় না।
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#181D27] leading-[1.55] mb-1.5">
                  ২. নাম, শিক্ষাপ্রতিষ্ঠান ও যোগাযোগের তথ্য কেন চাওয়া হয়?
                </h3>
                <p>
                  বিভিন্ন শ্রেণি ও এলাকার শিক্ষার্থীদের প্রয়োজন আলাদা হয়। শিক্ষার্থীর প্রেক্ষাপট বুঝতে এবং প্রয়োজনে পরবর্তী মতামত বা{' '}
                  <span className="font-en">StudyOS</span> সংক্রান্ত আপডেট জানাতে মোবাইল নম্বর চাওয়া হয়।
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#181D27] leading-[1.55] mb-1.5">
                  ৩. জমাকৃত তথ্য কীভাবে ব্যবহৃত হয়?
                </h3>
                <p>
                  সার্ভের উত্তরগুলো কেবল শিক্ষার্থীদের পড়ার অভ্যাস, সমস্যা ও চাহিদা বোঝার জন্য এবং{' '}
                  <span className="font-en">StudyOS</span> প্ল্যাটফর্মকে আরও উপযোগী করতে ব্যবহার করা হয়।
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#181D27] leading-[1.55] mb-1.5">
                  ৪. তথ্য প্রকাশ ও বিক্রি না করার নীতি
                </h3>
                <p>
                  আপনার ব্যক্তিগত তথ্য কখনোই জনসম্মুখে বা কোনো ওয়েবসাইটে প্রকাশ করা হবে না এবং কোনো ব্যক্তি বা প্রতিষ্ঠানের কাছে বিক্রি করা হবে না।
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#181D27] leading-[1.55] mb-1.5">
                  ৫. কারা এই তথ্য দেখতে পারবেন?
                </h3>
                <p>
                  জমাকৃত উত্তরগুলো <span className="font-en">StudyOS</span>-এর ডেভেলপার ও পরিচালনাকারী টিম দেখতে ও বিশ্লেষণ করতে পারবেন।
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#181D27] leading-[1.55] mb-1.5">
                  ৬. তৃতীয় পক্ষের সেবা (হোস্টিং ও ইমেইল)
                </h3>
                <p>
                  ওয়েবসাইটটি হোস্ট করার জন্য হোস্টিং সেবা (<span className="font-en">Vercel</span>) এবং সার্ভে উত্তর পাঠানোর জন্য আপনার নিজের ইমেইল অ্যাপ ও{' '}
                  <span className="font-en">Gmail (studyosbd@gmail.com)</span> ব্যবহৃত হয়। ফলে ইমেইল আদান-প্রদান ও ওয়েবসাইট পরিচালনার অংশ হিসেবে তৃতীয় পক্ষের হোস্টিং বা ইমেইল সেবার মাধ্যমে তথ্য প্রক্রিয়াজাত হতে পারে।
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#181D27] leading-[1.55] mb-1.5">
                  ৭. তথ্য কতদিন সংরক্ষণ করা হতে পারে?
                </h3>
                <p>
                  <span className="font-en">StudyOS</span>-এর গবেষণা ও উন্নয়নের কাজ চলাকালীন সময় পর্যন্ত অথবা ব্যবহারকারী তার তথ্য মুছে ফেলার অনুরোধ না করা পর্যন্ত এই মতামতগুলো সংরক্ষণ করা হতে পারে।
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-[#181D27] leading-[1.55] mb-1.5">
                  ৮. অপ্রাপ্তবয়স্ক শিক্ষার্থীদের জন্য তথ্য
                </h3>
                <p>
                  ১৮ বছরের কম বয়সী শিক্ষার্থীদের ক্ষেত্রে, সার্ভেতে অংশগ্রহণ বা ব্যক্তিগত তথ্য দেওয়ার আগে মা-বাবা বা অভিভাবকের অনুমতি নেওয়ার অনুরোধ করা হচ্ছে।
                </p>
              </div>

              <div className="md:col-span-2 pt-3 border-t border-[#EFECE6]">
                <h3 className="font-semibold text-[#181D27] leading-[1.55] mb-1.5">
                  ৯. তথ্য সংশোধন, মুছে ফেলা ও যোগাযোগ
                </h3>
                <p>
                  আপনি পূর্বে জমা দেওয়া কোনো তথ্য সংশোধন বা মুছে ফেলতে চাইলে অথবা প্রাইভেসি সংক্রান্ত যেকোনো প্রশ্ন থাকলে অনুগ্রহ করে{' '}
                  <a
                    href="mailto:studyosbd@gmail.com"
                    className="font-en text-[#0B615A] font-semibold underline underline-offset-2 hover:text-[#084C46]"
                  >
                    studyosbd@gmail.com
                  </a>{' '}
                  ঠিকানায় ইমেইল করুন।
                </p>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E6E1D8] bg-[#F8F6F1] py-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] sm:text-sm text-[#525A68] leading-[1.6]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-en-display font-semibold text-[#181D27]">StudyOS</span>
            <span aria-hidden="true">·</span>
            <span className="font-bn">শিক্ষার্থী উদ্যোগ</span>
            <span aria-hidden="true">·</span>
            <a
              href="mailto:studyosbd@gmail.com"
              className="font-en hover:text-[#181D27] transition-colors"
            >
              studyosbd@gmail.com
            </a>
          </div>
          <div className="font-bn flex flex-wrap items-center gap-x-4 gap-y-2">
            <a href="#faq" className="hover:text-[#181D27] transition-colors">
              সাধারণ জিজ্ঞাসা (<span className="font-en">FAQ</span>)
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="#privacy-policy"
              onClick={openPrivacySection}
              className="hover:text-[#181D27] transition-colors"
            >
              প্রাইভেসি পলিসি (<span className="font-en">Privacy Policy</span>)
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="https://studyosbd.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="font-en text-[#0B615A] hover:underline font-medium"
            >
              studyosbd.netlify.app
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
