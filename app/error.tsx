"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RotateCcw, Home, AlertCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/components/LanguageProvider";

export type Language = "en" | "ar";

const translations = {
  en: {
    tag: "System Alert",
    title: "Something Went Wrong",
    description:
      "An unexpected error occurred while loading this page. You can try refreshing the component or return to the homepage.",
    tryAgain: "Try Again",
    backHome: "Back to Home",
    reportIssue: "Report Issue",
    errorDigest: "Error Digest",
  },
  ar: {
    tag: "تنبيه النظام",
    title: "حدث خطأ غير متوقع",
    description:
      "حدث خطأ أثناء تحميل هذه الصفحة. يمكنك محاولة إعادة المحاولة أو العودة إلى الصفحة الرئيسية.",
    tryAgain: "إعادة المحاولة",
    backHome: "العودة للرئيسية",
    reportIssue: "إبلاغ عن مشكلة",
    errorDigest: "رمز الخطأ",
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

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const languageContext = useLanguage?.();
  const [internalLanguage, setInternalLanguage] = useState<Language>("en");

  const language = languageContext?.language || internalLanguage;
  const setLanguage = languageContext?.setLanguage || setInternalLanguage;

  const isArabic = language === "ar";
  const t = translations[language] || translations.en;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="flex min-h-screen flex-col justify-between bg-white text-slate-900 transition-all duration-200"
    >
      <Navbar language={language} onLanguageChange={setLanguage} />

      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-28 sm:px-8 sm:py-36 lg:px-12">
        {/* Ambient Glow */}
        <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
          <div className="h-96 w-162.5 rounded-full bg-[#1262af]/8 blur-3xl transform-gpu" />
        </div>

        <div className="mx-auto max-w-2xl text-center">
          {/* Top Tag */}
          <div className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-[0.2em] text-[#1262af]">
            <AlertCircle className="h-4 w-4" />
            <span>{t.tag}</span>
          </div>

          {/* Headline */}
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            {t.title}
          </h1>

          {/* Description */}
          <p className="mx-auto mt-3 max-w-md text-sm font-medium leading-relaxed text-slate-600 sm:text-base">
            {t.description}
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
            <button
              type="button"
              onClick={() => reset()}
              className="group inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#1262af] px-7 text-xs font-bold text-white shadow-lg shadow-[#1262af]/25 transition-all duration-200 hover:bg-blue-600 active:scale-95 sm:w-auto sm:text-sm"
            >
              <RotateCcw className="h-4 w-4 transition-transform duration-200 group-hover:-rotate-45" />
              <span>{t.tryAgain}</span>
            </button>

            <Link
              href="/"
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 text-xs font-bold text-slate-800 shadow-xs transition-all duration-200 hover:border-[#1262af] hover:text-[#1262af] active:scale-95 sm:w-auto sm:text-sm"
            >
              <Home className="h-4 w-4" />
              <span>{t.backHome}</span>
            </Link>

            <a
              href="https://wa.me/211926692952"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-transparent bg-slate-100 px-6 text-xs font-bold text-slate-700 transition-all duration-200 hover:bg-slate-200 active:scale-95 sm:w-auto sm:text-sm"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#1262af]" />
              <span>{t.reportIssue}</span>
            </a>
          </div>

          {/* Digest Reference */}
          {error.digest && (
            <p className="mt-8 font-mono text-[11px] text-slate-400" dir="ltr">
              {t.errorDigest}: {error.digest}
            </p>
          )}
        </div>
      </main>

      <Footer language={language} />
    </div>
  );
}