"use client";

import React, { useRef, useState, useCallback, useMemo } from "react";
import { Globe, Target, Sparkles, TrendingUp, LucideIcon } from "lucide-react";

export type Language = "en" | "ar";

interface TrustItemData {
  label: string;
  detail: string;
  badge: string;
  icon: LucideIcon;
}

interface TrustBarProps {
  language?: Language;
}

const trustContent: Record<Language, TrustItemData[]> = {
  en: [
    {
      label: "Medical Websites",
      detail: "Fast & Phone-Friendly",
      badge: "HIPAA Compliant",
      icon: Globe,
    },
    {
      label: "Patient Inquiries",
      detail: "Daily Confirmed Calls",
      badge: "High Intent",
      icon: Target,
    },
    {
      label: "Social Media & Video",
      detail: "Build Clinical Trust",
      badge: "Authority",
      icon: Sparkles,
    },
    {
      label: "Practice Growth",
      detail: "Full Weekly Calendars",
      badge: "Predictable",
      icon: TrendingUp,
    },
  ],
  ar: [
    {
      label: "مواقع طبية متطورة",
      detail: "سريعة ومتوافقة مع الجوال",
      badge: "متوافقة مع HIPAA",
      icon: Globe,
    },
    {
      label: "استفسارات المرضى",
      detail: "مكالمات وحجوزات يومية مؤكدة",
      badge: "عالية الاستهداف",
      icon: Target,
    },
    {
      label: "وسائل التواصل والفيديو",
      detail: "بناء ثقة طبية وموثوقية",
      badge: "موثوقية سريرية",
      icon: Sparkles,
    },
    {
      label: "نمو الممارسة الطبية",
      detail: "جداول مواعيد أسبوعية ممتلئة",
      badge: "نمو مستمر",
      icon: TrendingUp,
    },
  ],
};

function BrandCard3D({
  item,
  isArabic,
}: {
  item: TrustItemData;
  isArabic: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const Icon = item.icon;

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;

    setCoords({ x, y });
  }, []);

  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => {
    setIsHovered(false);
    setCoords({ x: 0, y: 0 });
  };

  const rotateX = isHovered ? coords.y * -12 : 0;
  const rotateY = isHovered ? coords.x * 12 : 0;
  const lightX = isHovered ? ((coords.x + 1) / 2) * 100 : 50;
  const lightY = isHovered ? ((coords.y + 1) / 2) * 100 : 50;

  return (
    <div
      style={{ perspective: "1000px" }}
      className="group relative h-full w-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transformStyle: "preserve-3d",
        }}
        className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_4px_20px_-4px_rgba(18,98,175,0.06)] transition-all duration-200 ease-out will-change-transform hover:border-[#1262af]/40 hover:shadow-[0_20px_35px_-8px_rgba(18,98,175,0.18)]"
      >
        {/* Specular Glare Reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(280px circle at ${lightX}% ${lightY}%, rgba(18, 98, 175, 0.12), transparent 75%)`,
          }}
        />

        {/* Top Floating Glass Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-linear-to-r from-transparent via-[#1262af]/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* 3D Header Layer */}
        <div
          style={{ transform: "translateZ(26px)" }}
          className="flex items-center justify-between gap-3"
        >
          {/* Icon Box */}
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#1262af] to-[#0c447a] text-white shadow-[0_4px_12px_rgba(18,98,175,0.3)] transition-transform duration-300 group-hover:scale-105 group-hover:shadow-[0_6px_18px_rgba(18,98,175,0.45)]">
            <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
            <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </div>

          {/* Clinical Badge */}
          <span className="rounded-full border border-[#1262af]/15 bg-[#1262af]/5 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-[#1262af]">
            {item.badge}
          </span>
        </div>

        {/* 3D Content Layer */}
        <div
          style={{ transform: "translateZ(18px)" }}
          className={`mt-4 space-y-0.5 ${isArabic ? "text-right" : "text-left"}`}
        >
          <p className="text-sm font-bold tracking-tight text-slate-900 transition-colors duration-200 group-hover:text-[#1262af] sm:text-[15px]">
            {item.label}
          </p>
          <p className="text-xs font-medium text-slate-500">
            {item.detail}
          </p>
        </div>

        {/* Subtle Glass Inner Stroke */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl border border-white/80"
        />
      </div>
    </div>
  );
}

export default function TrustBar({ language = "en" }: TrustBarProps) {
  const isArabic = language === "ar";
  const items = useMemo(() => trustContent[language], [language]);

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative overflow-hidden border-y border-slate-200/80 bg-slate-50/70 px-4 py-8 sm:px-8 sm:py-10 lg:px-12"
    >
      {/* Precision Medical Blueprint Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#1262af0a_1px,transparent_1px),linear-gradient(to_bottom,#1262af0a_1px,transparent_1px)] bg-size-[3rem_3rem] mask-[radial-gradient(ellipse_70%_60%_at_50%_50%,#000_60%,transparent_100%)]"
      />

      {/* Brand Aura Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-[85%] rounded-full bg-[#1262af]/[0.035] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {items.map((item) => (
            <BrandCard3D
              key={item.label}
              item={item}
              isArabic={isArabic}
            />
          ))}
        </div>
      </div>
    </section>
  );
}