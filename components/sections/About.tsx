"use client";

import { CheckCircle2, ArrowRight } from "lucide-react";

export type Language = "en" | "ar";

interface AboutProps {
  language?: Language;
}

interface PillarItem {
  title: string;
  description: string;
}

const translations: Record<
  Language,
  {
    tag: string;
    headline: string;
    headlineHighlight: string;
    subtitle: string;
    cta: string;
    pillars: PillarItem[];
  }
> = {
  en: {
    tag: "About Future Mind",
    headline: "Helping Medical Businesses",
    headlineHighlight: "Grow Online.",
    subtitle:
      "Future Mind helps clinics, doctors, hospitals, and medical businesses build a stronger online presence and attract more patients.",
    cta: "Talk to Our Team",
    pillars: [
      {
        title: "Healthcare Focused",
        description:
          "We understand the needs of clinics, doctors, hospitals, and other medical businesses.",
      },
      {
        title: "Focused on Real Growth",
        description:
          "We focus on what matters: more enquiries, more bookings, and a stronger online presence.",
      },
      {
        title: "Simple & Done for You",
        description:
          "We handle your website, online presence, and digital marketing so you can focus on your patients.",
      },
    ],
  },
  ar: {
    tag: "عن فيوتشر مايند",
    headline: "مساعدة المنشآت الطبية",
    headlineHighlight: "على النمو عبر الإنترنت.",
    subtitle:
      "تساعد فيوتشر مايند العيادات والأطباء والمستشفيات والأنشطة الطبية على بناء حضور أقوى عبر الإنترنت وجذب المزيد من المرضى.",
    cta: "تحدث مع فريقنا",
    pillars: [
      {
        title: "التركيز على الرعاية الصحية",
        description:
          "نحن نفهم احتياجات العيادات والأطباء والمستشفيات والأنشطة الطبية الأخرى.",
      },
      {
        title: "التركيز على النمو الحقيقي",
        description:
          "نركز على ما يهم: المزيد من الاستفسارات، والمزيد من الحجوزات، وحضور أقوى عبر الإنترنت.",
      },
      {
        title: "بسيط وجاهز بالكامل",
        description:
          "نحن نتولى موقعك وتواجدك الرقمي وتسويقك الإلكتروني لتتمكن من التركيز على مرضاك.",
      },
    ],
  },
};

export default function About({ language = "en" }: AboutProps) {
  const isArabic = language === "ar";
  const t = translations[language];

  return (
    <section
      id="about"
      dir={isArabic ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12"
    >
      {/* Soft Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-96 w-175 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1262af]/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1262af] sm:text-xs">
            {t.tag}
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            {t.headline}{" "}
            <span className="text-[#1262af]">{t.headlineHighlight}</span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base lg:text-lg">
            {t.subtitle}
          </p>
        </div>

        {/* Pillars */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-y border-slate-200 py-10 md:grid-cols-3 md:gap-10">
          {t.pillars.map((item) => (
            <div key={item.title}>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1262af]" />

                <h3 className="text-base font-bold text-slate-950 sm:text-lg">
                  {item.title}
                </h3>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 flex justify-center sm:mt-12">
          <a
            href="#contact"
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1262af] px-8 text-sm font-bold text-white shadow-lg shadow-[#1262af]/25 transition-all duration-300 hover:bg-blue-700 active:scale-95"
          >
            <span>{t.cta}</span>

            <ArrowRight
              className={`h-4 w-4 transition-transform duration-300 ${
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