"use client";

import { useState } from "react";
import Link from "next/link";
import { Home } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";

export type Language = "en" | "ar";

const translations = {
  en: {
    errorTag: "Error 404",
    title: "Page Not Found",
    description:
      "The page you are looking for doesn't exist or has been moved. Use the options below to navigate back to safety.",
    backHome: "Back to Home",
    contactSupport: "Contact Support",
    quickLinksTitle: "Quick Links",
    quickLinks: [
      { name: "Services", href: "/#deliverables" },
      { name: "How It Works", href: "/#process" },
      { name: "Case Studies", href: "/#case-studies" },
      { name: "Book Consultation", href: "/#contact" },
    ],
  },
  ar: {
    errorTag: "خطأ 404",
    title: "الصفحة غير موجودة",
    description:
      "الصفحة التي تبحث عنها غير موجودة أو تم نقلها. استخدم الخيارات أدناه للعودة إلى المسار الصحيح.",
    backHome: "العودة للرئيسية",
    contactSupport: "تواصل مع الدعم",
    quickLinksTitle: "روابط سريعة",
    quickLinks: [
      { name: "الخدمات", href: "/#deliverables" },
      { name: "كيف نعمل", href: "/#process" },
      { name: "نتائج حقيقية", href: "/#case-studies" },
      { name: "احجز استشارة", href: "/#contact" },
    ],
  },
};

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.978-.276-.1-.477-.15-.678.15-.2.301-.778.978-.954 1.179-.176.2-.351.226-.652.075-.301-.15-1.272-.469-2.423-1.496-.895-.798-1.5-1.784-1.676-2.085-.176-.301-.019-.464.132-.614.136-.135.301-.351.452-.527.15-.176.2-.301.301-.502.1-.2.05-.376-.025-.526-.075-.15-.678-1.635-.93-2.241-.244-.589-.493-.509-.678-.518-.176-.008-.376-.01-.577-.01-.2 0-.527.075-.803.376s-1.054 1.029-1.054 2.509 1.079 2.91 1.229 3.111c.15.2 2.123 3.242 5.143 4.547.719.311 1.28.497 1.718.636.722.23 1.378.197 1.898.12.579-.087 1.78-.727 2.031-1.43.251-.703.251-1.305.176-1.43-.075-.126-.276-.201-.577-.351z" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.477 2 12c0 1.892.527 3.662 1.444 5.176L2 22l4.982-1.399A9.957 9.957 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.182c-1.628 0-3.143-.497-4.404-1.353l-.316-.214-3.265.916.916-3.18-.214-.34A8.143 8.143 0 0 1 3.818 12c0-4.519 3.663-8.182 8.182-8.182 4.519 0 8.182 3.663 8.182 8.182 0 4.519-3.663 8.182-8.182 8.182z"
      />
    </svg>
  );
}

export default function NotFound() {
  const languageContext = useLanguage?.();
  const [internalLanguage, setInternalLanguage] = useState<Language>("en");

  const language = languageContext?.language || internalLanguage;
  const setLanguage = languageContext?.setLanguage || setInternalLanguage;

  const isArabic = language === "ar";
  const t = translations[language];

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="flex min-h-screen flex-col justify-between bg-white text-slate-900 transition-all duration-200"
    >
      <Navbar language={language} onLanguageChange={setLanguage} />

      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-28 sm:px-8 sm:py-36 lg:px-12">
        {/* Soft Ambient Radial Background Light */}
        <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
          <div className="h-96 w-162.5 rounded-full bg-[#1262af]/8 blur-3xl transform-gpu" />
        </div>

        <div className="mx-auto max-w-2xl text-center">
          {/* Subtle Top Error Tag */}
          <span className="font-mono text-sm font-black uppercase tracking-[0.25em] text-[#1262af]">
            {t.errorTag}
          </span>

          {/* Large Clean Number Display */}
          <h1 className="mt-2 text-6xl font-extrabold tracking-tight text-slate-950 sm:text-8xl lg:text-9xl">
            4<span className="text-[#1262af]">0</span>4
          </h1>

          {/* Main Error Heading */}
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            {t.title}
          </h2>

          {/* Description */}
          <p className="mx-auto mt-3 max-w-md text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
            {t.description}
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
            <Link
              href="/"
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1262af] px-7 text-xs font-bold text-white shadow-lg shadow-[#1262af]/25 transition-all duration-200 hover:bg-blue-600 active:scale-95 sm:w-auto sm:text-sm"
            >
              <Home className="h-4 w-4" />
              <span>{t.backHome}</span>
            </Link>

            <a
              href="https://wa.me/211926692952"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 text-xs font-bold text-slate-800 shadow-xs transition-all duration-200 hover:border-[#1262af] hover:text-[#1262af] active:scale-95 sm:w-auto sm:text-sm"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#1262af]" />
              <span>{t.contactSupport}</span>
            </a>
          </div>

          {/* Quick Navigation Anchor Links */}
          <div className="mt-12 border-t border-slate-200/80 pt-8">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {t.quickLinksTitle}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-slate-700 sm:text-sm">
              {t.quickLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="hover:text-[#1262af] hover:underline"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer language={language} />
    </div>
  );
}