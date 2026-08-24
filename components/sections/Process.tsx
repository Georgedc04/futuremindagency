"use client";

import Image from "next/image";
import { 
  PhoneCall, 
  Layers, 
  MapPin, 
  CalendarCheck2, 
  ArrowRight,
  Sparkles,
  LucideIcon
} from "lucide-react";

export type Language = "en" | "ar";

interface OurProcessProps {
  language?: Language;
}

interface StepItem {
  step: string;
  title: string;
  timeline: string;
  description: string;
  icon: LucideIcon;
  tag: string;
}

const stepsByLang: Record<Language, StepItem[]> = {
  en: [
    {
      step: "01",
      title: "15-Min Strategy Call",
      timeline: "Day 1",
      description:
        "We review your clinic's treatments, target patient volume, and current bottlenecks to map out a clear plan.",
      icon: PhoneCall,
      tag: "Discovery",
    },
    {
      step: "02",
      title: "System Buildout",
      timeline: "Days 2–5",
      description:
        "We design your phone-friendly booking system, direct WhatsApp links, and doctor profiles.",
      icon: Layers,
      tag: "Done-For-You",
    },
    {
      step: "03",
      title: "Google Setup & Launch",
      timeline: "Days 6–7",
      description:
        "We optimize your clinic on Google Maps so local searchers in your city find your practice first.",
      icon: MapPin,
      tag: "Go Live",
    },
    {
      step: "04",
      title: "Daily Patient Bookings",
      timeline: "Ongoing",
      description:
        "Patients begin scheduling consultations directly from their phones with automatic reminders.",
      icon: CalendarCheck2,
      tag: "Growth",
    },
  ],
  ar: [
    {
      step: "01",
      title: "مكالمة استراتيجية 15 دقيقة",
      timeline: "اليوم 1",
      description:
        "نراجع خدمات عيادتك، والعدد المستهدف من المرضى، والتحديات الحالية لوضع خطة واضحة.",
      icon: PhoneCall,
      tag: "استكشاف",
    },
    {
      step: "02",
      title: "بناء النظام",
      timeline: "الأيام 2–5",
      description:
        "نصمم نظام حجز متوافق مع الهاتف، وروابط واتساب مباشرة، وملفات تعريفية للأطباء.",
      icon: Layers,
      tag: "جاهز بالكامل",
    },
    {
      step: "03",
      title: "إعداد Google والإطلاق",
      timeline: "الأيام 6–7",
      description:
        "نهيئ عيادتك على خرائط Google ليجد الباحثون في مدينتك عيادتك أولاً.",
      icon: MapPin,
      tag: "إطلاق مباشر",
    },
    {
      step: "04",
      title: "حجوزات مرضى يومية",
      timeline: "مستمر",
      description:
        "يبدأ المرضى بجدولة الاستشارات مباشرة من هواتفهم مع تذكيرات تلقائية.",
      icon: CalendarCheck2,
      tag: "نمو",
    },
  ],
};

const translations = {
  en: {
    tag: "How It Works",
    headline: "From First Call to",
    headlineHighlight: "Booked Patients.",
    subtitle: "A simple 7-day rollout with zero downtime for your clinic staff.",
    phase: "Phase",
    calloutTitle: "Ready to begin Step 01 for your clinic?",
    calloutDesc:
      "Book a free 15-minute consultation to map out your practice's digital system.",
    calloutCta: "Start Step 01",
  },
  ar: {
    tag: "كيف نعمل",
    headline: "من المكالمة الأولى إلى",
    headlineHighlight: "مرضى مؤكدين.",
    subtitle: "خطة عمل بسيطة لمدة 7 أيام دون أي انقطاع لفريق عيادتك.",
    phase: "المرحلة",
    calloutTitle: "هل أنت مستعد لبدء الخطوة 01 لعيادتك؟",
    calloutDesc:
      "احجز استشارة مجانية لمدة 15 دقيقة لتحديد النظام الرقمي لعيادتك.",
    calloutCta: "ابدأ الخطوة 01",
  },
};

export default function OurProcess({ language = "en" }: OurProcessProps) {
  const isArabic = language === "ar";
  const t = translations[language];
  const steps = stepsByLang[language];

  return (
    <section
      id="process"
      dir={isArabic ? "rtl" : "ltr"}
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-white px-4 py-16 sm:px-8 lg:px-12"
    >
      {/* Background Soft Glow & Visible Logo Watermark */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden">
        {/* Soft Radial Ambient Glow */}
        <div className="h-80 w-140 rounded-full bg-[#1262af]/8 blur-3xl transform-gpu sm:h-96 sm:w-162.5" />

        {/* Clear & Subtle Logo Watermark */}
        <div className="absolute flex items-center justify-center opacity-10 sm:opacity-[0.12] select-none">
          <Image
            src="/logo.png"
            alt="Watermark"
            width={700}
            height={700}
            priority
            draggable={false}
            className="h-auto w-90 object-contain sm:w-130 lg:w-170"
          />
        </div>
      </div>

      <div className="mx-auto my-auto flex w-full max-w-6xl flex-col justify-center">
        
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1262af] sm:text-xs">
            {t.tag}
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            {t.headline} <span className="text-[#1262af]">{t.headlineHighlight}</span>
          </h2>
          <p className="mt-3 text-xs text-slate-600 sm:text-base">
            {t.subtitle}
          </p>
        </div>

        {/* 4 Process Cards */}
        <div className="relative">
          {/* Desktop Connecting Line */}
          <div className="pointer-events-none absolute top-7 left-12 right-12 hidden h-0.5 border-t-2 border-dashed border-slate-200 lg:block" />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {steps.map((item, idx) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.step}
                  className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white/85 backdrop-blur-xs p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#1262af]/40 hover:bg-white hover:shadow-xl hover:shadow-[#1262af]/10"
                >
                  <div>
                    {/* Top Step Marker & Badge */}
                    <div className="flex items-center justify-between">
                      <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-100 bg-white font-mono text-xs font-black text-[#1262af] shadow-xs transition-colors group-hover:bg-[#1262af] group-hover:text-white">
                        {item.step}
                      </div>

                      <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold text-[#1262af]">
                        {item.timeline}
                      </span>
                    </div>

                    {/* Icon & Title */}
                    <div className="mt-5 flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-500/10 text-[#1262af]">
                        <Icon className="h-3.5 w-3.5" />
                      </div>
                      <h3 className="text-sm font-bold text-slate-950 sm:text-base">
                        {item.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>

                  {/* Bottom Phase Tag */}
                  <div className="mt-5 flex items-center justify-between border-t border-slate-200/60 pt-3 text-[10px] font-semibold text-slate-400 sm:text-[11px]">
                    <span>{t.phase} {idx + 1}</span>
                    <span className="text-[#1262af]">{item.tag}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Callout Card */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#1262af]/20 bg-linear-to-r from-blue-50/90 via-white to-blue-50/60 p-5 shadow-sm transition-all sm:flex-row sm:px-7">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1262af] text-white shadow-md shadow-[#1262af]/25">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-950 sm:text-base">
                {t.calloutTitle}
              </h4>
              <p className="text-xs text-slate-600">
                {t.calloutDesc}
              </p>
            </div>
          </div>

          <a
            href="#contact"
            className="group inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#1262af] px-6 text-xs font-bold text-white shadow-md shadow-[#1262af]/25 transition-all hover:bg-blue-600 active:scale-95"
          >
            <span>{t.calloutCta}</span>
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
    </section>
  );
}