"use client";

import { useState } from "react";
import { 
  ArrowRight, 
  Check, 
  X, 
  MessageCircle, 
  Phone, 
  TrendingUp} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export type Language = "en" | "ar";

interface ResultsProps {
  language?: Language;
}

interface PracticeType {
  id: string;
  tab: string;
  title: string;
  growth: string;
  growthSub: string;
  before: string[];
  after: string[];
  highlight: string;
}

const practiceTypesByLang: Record<Language, PracticeType[]> = {
  en: [
    {
      id: "dental",
      tab: "Dental Clinics",
      title: "Dental & Implant Practices",
      growth: "+185%",
      growthSub: "More patient inquiries",
      before: [
        "Slow website on phones that lost visitors immediately",
        "Patients had to call reception just to ask about basic treatments",
        "Empty gaps in the weekly chair schedule",
      ],
      after: [
        "1-tap WhatsApp button for instant booking in seconds",
        "Clear treatment breakdown so patients book immediately",
        "Full calendar booked 2 weeks in advance",
      ],
      highlight: "Patients now book cleanings, checkups, and implants directly on WhatsApp.",
    },
    {
      id: "specialist",
      tab: "Specialist Practices",
      title: "Medical Specialist Clinics",
      growth: "3.2x",
      growthSub: "More booked consultations",
      before: [
        "Patients couldn't find doctor background or verified reviews",
        "Staff spent hours answering the exact same questions daily",
        "High rate of missed visits with zero advance notice",
      ],
      after: [
        "Clear doctor profile with degrees, experience, and real reviews",
        "Quick 20-second consultation request form",
        "Automatic SMS reminders to eliminate missed appointments",
      ],
      highlight: "Patients trust the doctor's expertise before even walking into the clinic.",
    },
    {
      id: "family",
      tab: "Family Clinics",
      title: "Primary & Walk-in Clinics",
      growth: "50+",
      growthSub: "New patients every week",
      before: [
        "Didn't show up when local families searched on Google Maps",
        "Relied only on word of mouth with unpredictable slow days",
        "No way for families to book visits in the evening or night",
      ],
      after: [
        "Top result on Google Maps for local neighborhood searches",
        "24/7 online booking so families can schedule anytime",
        "Direct tap-to-call button on every page",
      ],
      highlight: "Local families find and choose the clinic first when someone needs care.",
    },
  ],
  ar: [
    {
      id: "dental",
      tab: "عيادات الأسنان",
      title: "عيادات الأسنان وزراعة الأسنان",
      growth: "+185%",
      growthSub: "المزيد من استفسارات المرضى",
      before: [
        "موقع بطيء على الهواتف يفقد الزوار فوراً",
        "اضطرار المرضى للاتصال بالاستقبال للسؤال عن العلاجات الأساسية",
        "فراغات غير ممتلئة في جدول المواعيد الأسبوعي",
      ],
      after: [
        "زر واتساب بنقرة واحدة للحجز الفوري في ثوانٍ",
        "شرح واضح للعلاجات ليشجع المرضى على الحجز فوراً",
        "جدول مواعيد مكتمل ومحجوز لأسبوعين مقدماً",
      ],
      highlight: "المرضى يحجزون الآن التنظيف والفحوصات والزراعة مباشرة عبر واتساب.",
    },
    {
      id: "specialist",
      tab: "العيادات التخصصية",
      title: "عيادات الأطباء الاستشاريين",
      growth: "3.2x",
      growthSub: "المزيد من الاستشارات المؤكدة",
      before: [
        "صعوبة عثور المرضى على مؤهلات الطبيب أو التقييمات الموثقة",
        "قضاء الفريق ساعات يومياً للإجابة على نفس الأسئلة المتكررة",
        "معدل مرتفع لتغيب المرضى دون إشعار مسبق",
      ],
      after: [
        "ملف تعريفي واضح للطبيب بالشهادات والخبرات والتقييمات الحقيقية",
        "نموذج سريع لطلب الاستشارة في 20 ثانية",
        "تذكيرات تلقائية عبر الرسائل القصيرة للحد من المواعيد الفائتة",
      ],
      highlight: "يثق المرضى بخبرة الطبيب حتى قبل دخولهم العيادة.",
    },
    {
      id: "family",
      tab: "عيادات طب الأسرة",
      title: "عيادات الرعاية الأولية والزيارات الطارئة",
      growth: "+50",
      growthSub: "مريض جديد كل أسبوع",
      before: [
        "عدم الظهور عند بحث العائلات القريبة على خرائط Google",
        "الاعتماد فقط على التوصيات الشفهية مع أيام عمل راكدة وغير متوقعة",
        "عدم وجود طريقة تتيح للعائلات حجز المواعيد مساءً أو ليلاً",
      ],
      after: [
        "النتيجة الأولى على خرائط Google لبحث العائلات في المنطقة",
        "حجز عبر الإنترنت على مدار الساعة يتيح الحجز في أي وقت",
        "زر اتصال مباشر بنقرة واحدة في كل صفحة",
      ],
      highlight: "العائلات القريبة تجد العيادة وتختارها أولاً عند الحاجة للرعاية.",
    },
  ],
};

const translations = {
  en: {
    tag: "Real Results",
    headline: "Problems We Fix For",
    headlineHighlight: "Clinics.",
    subtitle: "Select a practice type to see what was holding them back and how we fixed it.",
    verifiedOutcome: "Verified Outcome",
    theProblems: "The Problems",
    howWeFixedIt: "How We Fixed It",
    clinicGrowth: "Clinic Growth",
    whatsappAction: "Patients send quick WhatsApp messages",
    phoneAction: "Patients call directly from their phone screen",
    cta: "Fix This For Your Clinic",
  },
  ar: {
    tag: "نتائج حقيقية",
    headline: "مشاكل نحلها لـ",
    headlineHighlight: "العيادات.",
    subtitle: "اختر نوع العيادة لترى ما كان يعيق نموها وكيف قمنا بحله.",
    verifiedOutcome: "نتائج موثقة",
    theProblems: "المشاكل",
    howWeFixedIt: "كيف قمنا بحلها",
    clinicGrowth: "نمو العيادة",
    whatsappAction: "المرضى يرسلون رسائل واتساب سريعة",
    phoneAction: "المرضى يتصلون مباشرة من شاشة الهاتف",
    cta: "حل هذه المشاكل لعيادتك",
  },
};

export default function Results({ language = "en" }: ResultsProps) {
  const [activeTab, setActiveTab] = useState(0);
  const isArabic = language === "ar";
  const t = translations[language];
  const practiceTypes = practiceTypesByLang[language];
  const current = practiceTypes[activeTab] || practiceTypes[0];

  return (
    <section
      id="case-studies"
      dir={isArabic ? "rtl" : "ltr"}
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-white px-4 py-16 sm:px-8 lg:px-12"
    >
      {/* Background Soft Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div className="h-96 w-175 rounded-full bg-[#1262af]/5 blur-3xl transform-gpu" />
      </div>

      <div className="mx-auto my-auto flex w-full max-w-6xl flex-col justify-center">
        
        {/* Section Header */}
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1262af] sm:text-xs">
            {t.tag}
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            {t.headline} <span className="text-[#1262af]">{t.headlineHighlight}</span>
          </h2>
          <p className="mt-2 text-xs text-slate-600 sm:text-sm md:text-base">
            {t.subtitle}
          </p>
        </div>

        {/* Pill Selector */}
        <div className="mx-auto mb-8 flex justify-center">
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full border border-slate-200/80 bg-slate-100/80 p-1.5 shadow-inner">
            {practiceTypes.map((item, idx) => {
              const isSelected = activeTab === idx;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(idx)}
                  className={`relative rounded-full px-4 py-1.5 text-center text-xs font-bold transition-colors duration-200 sm:px-5 sm:py-2 ${
                    isSelected
                      ? "text-white"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="activeResultPill"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                      className="absolute inset-0 rounded-full bg-[#1262af] shadow-md shadow-[#1262af]/30"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{item.tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Transformation Showcase Bento */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8"
          >
            
            {/* Left Box: Problems vs Fixes (7 Cols) */}
            <div className="flex flex-col justify-between rounded-[2rem] border border-slate-200/80 bg-slate-50/50 p-6 sm:p-8 lg:col-span-7">
              <div>
                <div className="flex items-center justify-between border-b border-slate-200/70 pb-4">
                  <h3 className="text-base font-extrabold text-slate-950 sm:text-xl">
                    {current.title}
                  </h3>
                  <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-[#1262af]">
                    {t.verifiedOutcome}
                  </span>
                </div>

                {/* 2-Column Split: The Problem vs The Fix */}
                <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
                  
                  {/* Problems */}
                  <div className="rounded-2xl border border-rose-200/60 bg-rose-50/40 p-4">
                    <div className="flex items-center gap-1.5 text-rose-600">
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-rose-100">
                        <X className="h-3 w-3" />
                      </div>
                      <h4 className="text-[11px] font-bold uppercase tracking-wider">
                        {t.theProblems}
                      </h4>
                    </div>

                    <ul className="mt-3 space-y-2">
                      {current.before.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-xs text-slate-600">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-400" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Fixes */}
                  <div className="rounded-2xl border border-emerald-200/60 bg-emerald-50/40 p-4">
                    <div className="flex items-center gap-1.5 text-emerald-600">
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100">
                        <Check className="h-3 w-3" />
                      </div>
                      <h4 className="text-[11px] font-bold uppercase tracking-wider">
                        {t.howWeFixedIt}
                      </h4>
                    </div>

                    <ul className="mt-3 space-y-2">
                      {current.after.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-xs font-medium text-slate-800">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </div>
            </div>

            {/* Right Box: Matching Solid #1262af Blue Card (5 Cols) */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-[#1262af] p-6 text-white shadow-xl shadow-[#1262af]/25 sm:p-8 lg:col-span-5">
              {/* Ambient Graphic Accent */}
              <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />

              <div className="relative z-10">
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-200">
                  {t.clinicGrowth}
                </span>

                {/* Big Metric Display */}
                <div className="mt-3 flex items-baseline gap-2.5">
                  <span className="text-5xl font-black tracking-tight text-white sm:text-6xl">
                    {current.growth}
                  </span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md">
                    <TrendingUp className="h-4 w-4" />
                  </div>
                </div>

                <p className="mt-1 text-sm font-bold text-blue-100 sm:text-base">
                  {current.growthSub}
                </p>

                {/* Direct Patient Actions */}
                <div className="mt-6 space-y-3 border-t border-white/20 pt-6">
                  <div className="flex items-center gap-3 text-xs text-blue-50">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/15 text-white">
                      <MessageCircle className="h-3.5 w-3.5" />
                    </div>
                    <span>{t.whatsappAction}</span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-blue-50">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/15 text-white">
                      <Phone className="h-3.5 w-3.5" />
                    </div>
                    <span>{t.phoneAction}</span>
                  </div>
                </div>
              </div>

              {/* White CTA Button matching the theme */}
              <div className="relative z-10 mt-8">
                <a
                  href="#contact"
                  className="group flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-white px-5 text-xs font-bold text-[#1262af] shadow-lg shadow-black/10 transition-all hover:bg-blue-50 active:scale-98 sm:text-sm"
                >
                  <span>{t.cta}</span>
                  <ArrowRight
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isArabic
                        ? "rotate-180 group-hover:-translate-x-1"
                        : "group-hover:translate-x-1"
                    }`}
                  />
                </a>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}