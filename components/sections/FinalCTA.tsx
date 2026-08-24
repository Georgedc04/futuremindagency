"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

export type Language = "en" | "ar";

interface FinalCTAProps {
  language?: Language;
}

const translations = {
  en: {
    headline: "Ready to Fill Your Clinic's Weekly Calendar?",
    subtitle:
      "We build phone-friendly booking systems that turn everyday local searches into confirmed consultations for your medical practice.",
    consultationBtn: "Book a Free Consultation",
    whatsappBtn: "Chat on WhatsApp",
    whatsappAria: "Chat on WhatsApp",
    highlights: [
      "No technical complexity",
      "Free 15-minute strategy call",
      "Healthcare practices only",
    ],
  },
  ar: {
    headline: "هل أنت مستعد لملء جدول مواعيد عيادتك الأسبوعي؟",
    subtitle:
      "نبني أنظمة حجز متوافقة مع الهواتف تحول عمليات البحث المحلية اليومية إلى استشارات مؤكدة لممارستك الطبية.",
    consultationBtn: "احجز استشارة مجانية",
    whatsappBtn: "تحدث عبر واتساب",
    whatsappAria: "تحدث عبر واتساب",
    highlights: [
      "بدون تعقيدات تقنية",
      "مكالمة استراتيجية مجانية لمدة 15 دقيقة",
      "للممارسات الطبية فقط",
    ],
  },
};

export default function FinalCTA({ language = "en" }: FinalCTAProps) {
  const isArabic = language === "ar";
  const t = translations[language];

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-[#1262af] py-20 text-white sm:py-28 lg:py-32"
    >
      {/* Ambient Lighting */}
      <div className="pointer-events-none absolute -top-24 left-1/2 z-0 h-96 w-175 -translate-x-1/2 rounded-full bg-white/10 blur-3xl transform-gpu" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-8">
        
        {/* Main Headline - Bold, Direct, Zero Badges */}
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {t.headline}
        </h2>

        {/* Subtitle */}
        <p className="mx-auto mt-5 max-w-2xl text-sm font-medium leading-relaxed text-blue-100 sm:text-base lg:text-lg">
          {t.subtitle}
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
          <a
            href="#contact"
            className="group flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-8 text-xs font-bold text-[#1262af] shadow-lg shadow-black/10 transition-all duration-200 hover:bg-blue-50 active:scale-95 sm:w-auto sm:text-sm"
          >
            <span>{t.consultationBtn}</span>
            <ArrowRight
              className={`h-4 w-4 transition-transform duration-200 ${
                isArabic
                  ? "rotate-180 group-hover:-translate-x-1"
                  : "group-hover:translate-x-1"
              }`}
            />
          </a>

          <a
            href="https://wa.me/211926692952"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.whatsappAria}
            className="group flex h-12 w-full items-center justify-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-7 text-xs font-bold text-white backdrop-blur-md transition-all duration-200 hover:border-white hover:bg-white/20 active:scale-95 sm:w-auto sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
            <span>{t.whatsappBtn}</span>
          </a>
        </div>

        {/* Clean Inline Highlights - No Boxes */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 border-t border-white/20 pt-8 text-xs font-medium text-blue-100 sm:gap-10 sm:text-sm">
          {t.highlights.map((item) => (
            <div key={item} className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-white" />
              <span>{item}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}