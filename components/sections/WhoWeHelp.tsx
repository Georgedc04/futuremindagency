"use client";

import { useState } from "react";
import { 
  Stethoscope, 
  UserCheck, 
  Building2, 
  Activity, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles,
  MessageCircle,
  CalendarCheck,
  MapPin,
  LucideIcon
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export type Language = "en" | "ar";

interface WhoWeHelpProps {
  language?: Language;
}

interface SpecialtyItem {
  id: string;
  tab: string;
  title: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  badge: string;
  benefits: string[];
  popularServices: string[];
  highlightFeature: {
    title: string;
    desc: string;
    icon: LucideIcon;
  };
}

const specialtiesByLang: Record<Language, SpecialtyItem[]> = {
  en: [
    {
      id: "primary",
      tab: "Family & General Clinics",
      title: "Family Doctors & Primary Care",
      tagline: "Everyday Patient Visits",
      description:
        "Make it effortless for local families to find your practice on Google Maps, check daily opening hours, and book routine visits in seconds.",
      icon: Stethoscope,
      badge: "Primary Care",
      benefits: [
        "Top placement when local families search on Google",
        "1-tap calling and WhatsApp button for quick queries",
        "Simple 24/7 appointment requests without phone queues",
      ],
      popularServices: ["General Medicine", "Pediatrics", "Urgent Walk-in", "Routine Checkups"],
      highlightFeature: {
        title: "Local Search Optimization",
        desc: "Local patients discover and call your clinic first when they need urgent care.",
        icon: MapPin,
      },
    },
    {
      id: "specialist",
      tab: "Specialists & Surgeons",
      title: "Specialist Physicians & Surgeons",
      tagline: "High-Trust Consultations",
      description:
        "Help patients with specific medical needs review your qualifications, clinical degrees, and book private consultations with zero friction.",
      icon: UserCheck,
      badge: "Medical Specialists",
      benefits: [
        "Detailed physician profile with degrees & verified reviews",
        "Direct consultation booking form with symptom details",
        "Automatic SMS reminders to eliminate missed appointments",
      ],
      popularServices: ["Cardiology", "Orthopedics", "Dermatology", "ENT & Surgery"],
      highlightFeature: {
        title: "Real-Time Booking Desk",
        desc: "Patients pick available calendar slots directly from their smartphones.",
        icon: CalendarCheck,
      },
    },
    {
      id: "labs",
      tab: "Labs & Diagnostic Centers",
      title: "Diagnostic Labs & Imaging Centers",
      tagline: "Testing & Health Packages",
      description:
        "Allow patients to browse full-body checkup packages, check test preparation guidelines, and reserve slots with automated confirmations.",
      icon: Building2,
      badge: "Diagnostics",
      benefits: [
        "Clear test pricing and full-body health package catalog",
        "Instant WhatsApp booking for home blood sample collection",
        "Fast digital report access and download portal links",
      ],
      popularServices: ["Blood Tests", "MRI & CT Scans", "Ultrasound", "Health Packages"],
      highlightFeature: {
        title: "Instant Test Booking",
        desc: "Patients reserve slots or request home collection via 1-tap WhatsApp.",
        icon: MessageCircle,
      },
    },
    {
      id: "specialty",
      tab: "Dental, Eye & Rehab",
      title: "Dental, Optical & Physiotherapy Centers",
      tagline: "Specialized Care & Therapy",
      description:
        "Keep treatment chairs and therapy rooms consistently full with direct mobile intake, before/after showcases, and automated recall reminders.",
      icon: Activity,
      badge: "Specialty Care",
      benefits: [
        "Visual treatment explainers (Implants, Aligners, Laser)",
        "Instant WhatsApp chat for pricing and procedure questions",
        "Automated 6-month checkup and recall reminders",
      ],
      popularServices: ["Dental Implants", "Orthodontics", "Eye Care", "Physiotherapy"],
      highlightFeature: {
        title: "Full Treatment Showcase",
        desc: "Patients clearly see procedure details and book treatment plans right away.",
        icon: Sparkles,
      },
    },
  ],
  ar: [
    {
      id: "primary",
      tab: "عيادات الأسرة والعامة",
      title: "أطباء الأسرة والرعاية الأولية",
      tagline: "زيارات المرضى اليومية",
      description:
        "اجعل من السهل على العائلات في منطقتك العثور على عيادتك على خرائط Google، والتحقق من ساعات العمل اليومية، وحجز الزيارات الروتينية في ثوانٍ.",
      icon: Stethoscope,
      badge: "الرعاية الأولية",
      benefits: [
        "ظهور في المقدمة عندما تبحث العائلات في منطقتك على Google",
        "زر اتصال وواتساب بنقرة واحدة للاستفسارات السريعة",
        "طلب مواعيد سهل على مدار الساعة طوال أيام الأسبوع دون انتظار على الهاتف",
      ],
      popularServices: ["الطب العام", "طب الأطفال", "زيارات طارئة", "فحوصات دورية"],
      highlightFeature: {
        title: "تحسين البحث المحلي",
        desc: "يكتشف المرضى القريبون عيادتك ويتصلون بها أولاً عند حاجتهم لرعاية عاجلة.",
        icon: MapPin,
      },
    },
    {
      id: "specialist",
      tab: "الأطباء الاختصاصيون والجراحون",
      title: "الأطباء الاستشاريون والجراحون",
      tagline: "استشارات عالية الثقة",
      description:
        "ساعد المرضى ذوي الاحتياجات الطبية المحددة على مراجعة مؤهلاتك وشهاداتك وحجز استشارات خاصة بسلاسة تامة.",
      icon: UserCheck,
      badge: "أخصائيون طبيون",
      benefits: [
        "ملف تعريفي مفصل للطبيب مع المؤهلات والتقييمات الموثقة",
        "نموذج حجز استشارة مباشر مع تفاصيل الأعراض",
        "تذكيرات تلقائية عبر الرسائل النصية للحد من المواعيد الفائتة",
      ],
      popularServices: ["أمراض القلب", "جراحة العظام", "الجلدية", "الأنف والأذن والحنجرة والجراحة"],
      highlightFeature: {
        title: "مكتب حجز فوري",
        desc: "يختار المرضى المواعيد المتاحة في الجدول مباشرة من هواتفهم الذكية.",
        icon: CalendarCheck,
      },
    },
    {
      id: "labs",
      tab: "المختبرات ومراكز التشخيص",
      title: "مختبرات التحاليل ومراكز الأشعة",
      tagline: "الفحوصات والباقات الصحية",
      description:
        "أتح للمرضى استعراض باقات الفحص الشامل، والاطلاع على إرشادات التحضير للفحص، وحجز المواعيد بتأكيد تلقائي.",
      icon: Building2,
      badge: "تشخيص طبي",
      benefits: [
        "أسعار فحص واضحة ودليل شامل لباقات الفحص الصحي",
        "حجز فوري عبر واتساب لسحب عينات الدم من المنزل",
        "وصول رقمي سريع وروابط لتحميل تقارير النتائج",
      ],
      popularServices: ["تحاليل الدم", "الرنين المغناطيسي والأشعة المقطعية", "الموجات فوق الصوتية", "باقات الفحص"],
      highlightFeature: {
        title: "حجز فوري للفحوصات",
        desc: "يحجز المرضى مواعيدهم أو يطلبون سحب العينات منزلياً بنقرة واحدة عبر واتساب.",
        icon: MessageCircle,
      },
    },
    {
      id: "specialty",
      tab: "الأسنان والعيون والعلاج الطبيعي",
      title: "مراكز طب الأسنان والعيون والعلاج الطبيعي",
      tagline: "رعاية وعلاجات تخصصية",
      description:
        "حافظ على امتلاء غرف العلاج وجلسات التأهيل باستمرار من خلال استقبال مباشر عبر الهاتف، وعرض نتائج الحالات، وتذكيرات المتابعة التلقائية.",
      icon: Activity,
      badge: "رعاية تخصصية",
      benefits: [
        "شرح مرئي للإجراءات العلاجية (الزراعة، التقويم، الليزر)",
        "محادثة فورية عبر واتساب للأسئلة المتعلقة بالأسعار والإجراءات",
        "تذكيرات دورية تلقائية للمتابعة وفحص كل 6 أشهر",
      ],
      popularServices: ["زراعة الأسنان", "تقويم الأسنان", "طب العيون", "العلاج الطبيعي"],
      highlightFeature: {
        title: "عرض علاجي متكامل",
        desc: "يرى المرضى تفاصيل الإجراءات بوضوح ويحجزون خطط العلاج على الفور.",
        icon: Sparkles,
      },
    },
  ],
};

const translations = {
  en: {
    tag: "Who We Help",
    headline: "Built For All",
    headlineHighlight: "Medical Practices.",
    subtitle:
      "Select your clinical specialty to see the exact digital booking system we configure for you.",
    setupHeading: "What We Set Up For Your Practice",
    treatmentsHeading: "Common Treatments Supported",
    growthEngine: "Growth Engine",
    dedicatedFlow: "Dedicated Flow",
    setupDays: "Configured in 7 days",
    stats: {
      mobileExp: "Mobile Patient Experience",
      mobileExpVal: "Sub-1s Load",
      directBook: "Direct Patient Bookings",
      directBookVal: "WhatsApp & Calling",
      training: "Clinic Staff Training",
      trainingVal: "Included",
    },
    practiceCta: "Set Up For Your Practice",
    bottomCta: "Ask About Your Specialty",
  },
  ar: {
    tag: "من نساعد",
    headline: "مصمم لجميع",
    headlineHighlight: "الممارسات الطبية.",
    subtitle:
      "اختر تخصصك الطبي للاطلاع على نظام الحجز الرقمي المخصص لعيادتك.",
    setupHeading: "ما نقوم بإعداده لعيادتك",
    treatmentsHeading: "العلاجات والخدمات الشائعة",
    growthEngine: "محرك النمو",
    dedicatedFlow: "مسار مخصص",
    setupDays: "يتم إعداده خلال 7 أيام",
    stats: {
      mobileExp: "تجربة المريض على الهاتف",
      mobileExpVal: "تحميل أقل من ثانية",
      directBook: "حجوزات المرضى المباشرة",
      directBookVal: "واتساب والاتصال المباشر",
      training: "تدريب موظفي العيادة",
      trainingVal: "مشمول",
    },
    practiceCta: "إعداد لعيادتك",
    bottomCta: "استفسر عن تخصصك",
  },
};

export default function WhoWeHelp({ language = "en" }: WhoWeHelpProps) {
  const [activeTab, setActiveTab] = useState(0);
  const isArabic = language === "ar";
  const t = translations[language];
  const specialties = specialtiesByLang[language];
  const current = specialties[activeTab] || specialties[0];
  const Icon = current.icon;
  const FeatureIcon = current.highlightFeature.icon;

  return (
    <section
      id="who-we-help"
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

        {/* Interactive Practice Selector Pills */}
        <div className="mx-auto mb-8 flex justify-center">
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full border border-slate-200/80 bg-slate-100/80 p-1.5 shadow-inner">
            {specialties.map((item, idx) => {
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
                      layoutId="activeWhoWeHelpPill"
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

        {/* Dynamic Interactive Split Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8"
          >
            
            {/* Left Box: Clinical Details & Patient Benefits (7 Cols) */}
            <div className="flex flex-col justify-between rounded-[2rem] border border-slate-200/80 bg-slate-50/50 p-6 sm:p-8 lg:col-span-7">
              <div>
                {/* Header with Icon & Badge */}
                <div className="flex items-center justify-between border-b border-slate-200/70 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#1262af] sm:h-12 sm:w-12 sm:rounded-2xl">
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#1262af]">
                        {current.tagline}
                      </span>
                      <h3 className="text-base font-extrabold text-slate-950 sm:text-xl">
                        {current.title}
                      </h3>
                    </div>
                  </div>

                  <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-[#1262af]">
                    {current.badge}
                  </span>
                </div>

                {/* Description */}
                <p className="mt-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {current.description}
                </p>

                {/* Core Benefits */}
                <div className="mt-5 space-y-2.5">
                  <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {t.setupHeading}
                  </h4>
                  <ul className="space-y-2">
                    {current.benefits.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-xs text-slate-800 sm:text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1262af]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Treatment Chips */}
              <div className="mt-6 border-t border-slate-200/70 pt-4">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {t.treatmentsHeading}
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {current.popularServices.map((service) => (
                    <span
                      key={service}
                      className="rounded-lg border border-slate-200/80 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 shadow-xs"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Box: Solid Matching #1262af Blue Feature Panel (5 Cols) */}
            <div className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-[#1262af] p-6 text-white shadow-xl shadow-[#1262af]/25 sm:p-8 lg:col-span-5">
              {/* Ambient Graphic Accent */}
              <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />

              <div className="relative z-10">
                <div className="flex items-center justify-between border-b border-white/20 pb-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-200">
                    {t.growthEngine}
                  </span>
                  <span className="flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold text-white">
                    <Sparkles className="h-3 w-3" /> {t.dedicatedFlow}
                  </span>
                </div>

                {/* Highlight Card */}
                <div className="mt-6 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#1262af] shadow-xs">
                      <FeatureIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white sm:text-base">
                        {current.highlightFeature.title}
                      </h4>
                      <p className="text-xs text-blue-100">{t.setupDays}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-blue-50">
                    {current.highlightFeature.desc}
                  </p>
                </div>

                {/* Key Practice Stats */}
                <div className="mt-6 space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-blue-100">
                    <span>{t.stats.mobileExp}</span>
                    <span className="font-bold text-white">{t.stats.mobileExpVal}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-blue-100">
                    <span>{t.stats.directBook}</span>
                    <span className="font-bold text-white">{t.stats.directBookVal}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-blue-100">
                    <span>{t.stats.training}</span>
                    <span className="font-bold text-white">{t.stats.trainingVal}</span>
                  </div>
                </div>
              </div>

              {/* White Action Button */}
              <div className="relative z-10 mt-8">
                <a
                  href="#contact"
                  className="group flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-white px-5 text-xs font-bold text-[#1262af] shadow-lg shadow-black/10 transition-all hover:bg-blue-50 active:scale-98 sm:text-sm"
                >
                  <span>{t.practiceCta}</span>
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

        {/* Clean Centered Button at Bottom */}
        <div className="mt-10 flex justify-center sm:mt-12">
          <a
            href="#contact"
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1262af] px-8 text-xs font-bold text-white shadow-lg shadow-[#1262af]/25 transition-all duration-200 hover:bg-blue-600 active:scale-95 sm:text-sm"
          >
            <span>{t.bottomCta}</span>
            <ArrowRight
              className={`h-4 w-4 transition-transform duration-200 ${
                isArabic
                  ? "rotate-180 group-hover:-translate-x-1"
                  : "group-hover:translate-x-1"
              }`}
            />
          </a>
        </div>

      </div>
    </section>
  );
}