"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar, { Language } from "@/components/Navbar";
import Footer from "@/components/Footer";

import enPrivacy from "@/messages/en/privacy.json";
import arPrivacy from "@/messages/ar/privacy.json";

const translations = {
  en: enPrivacy,
  ar: arPrivacy,
};

export default function PrivacyPolicy() {
  const [language, setLanguage] = useState<Language>("en");
  const isArabic = language === "ar";
  const t = translations[language];

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className="min-h-screen bg-white text-slate-900 transition-all duration-200"
    >
      <Navbar language={language} onLanguageChange={setLanguage} />

      <main className="mx-auto max-w-4xl px-4 pt-28 pb-20 font-sans antialiased sm:px-8 sm:pt-36 sm:pb-24">
        {/* Document Header */}
        <header className="border-b border-slate-300 pb-3">
          <h1 className="text-3xl font-serif font-normal tracking-tight text-slate-950 sm:text-4xl">
            {t.title}
          </h1>
          <p className="mt-1 text-xs font-sans text-slate-500">
            {t.lastUpdated}
          </p>
        </header>

        {/* Lead Summary */}
        <div className="mt-6 text-sm leading-relaxed text-slate-700 sm:text-base sm:leading-7">
          <p>
            {isArabic ? "تحترم " : ""}
            <strong>{t.lead.agency}</strong> {t.lead.suffix}
          </p>
        </div>

        {/* Wikipedia-Style Table of Contents */}
        <nav
          aria-label="Table of contents"
          className="my-8 inline-block min-w-72 max-w-full border border-slate-300 bg-slate-50/75 p-4 text-xs sm:text-sm"
        >
          <div className="mb-2.5 flex items-center justify-between border-b border-slate-200 pb-1.5 font-bold tracking-wide text-slate-900">
            <span>{t.tocTitle}</span>
          </div>
          <ol className="space-y-1 text-slate-700">
            {t.sections.map((sec, idx) => (
              <li key={sec.id} className="flex items-baseline gap-2">
                <span className="font-mono text-[11px] font-semibold text-[#1262af]">
                  {idx + 1}
                </span>
                <a
                  href={`#${sec.id}`}
                  className="text-[#1262af] hover:underline"
                >
                  {sec.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Article Body */}
        <article className="space-y-10 text-sm leading-relaxed text-slate-800 sm:text-base sm:leading-7">
          {t.sections.map((sec, idx) => (
            <section key={sec.id} id={sec.id} className="scroll-mt-24">
              <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
                <span className={`font-sans text-base font-bold text-[#1262af] sm:text-lg ${isArabic ? "ml-2" : "mr-2"}`}>
                  {idx + 1}.
                </span>
                {sec.title}
              </h2>

              {/* Primary list intro */}
              {sec.intro && <p className="mt-3">{sec.intro}</p>}

              {/* Primary items */}
              {sec.items && (
                <ul className={`mt-2 list-disc space-y-1 text-slate-700 ${isArabic ? "pr-6" : "pl-6"}`}>
                  {sec.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              {/* Secondary list (e.g., Section 1 auto-collected items) */}
              {"secondaryIntro" in sec && sec.secondaryIntro && (
                <p className="mt-4">{sec.secondaryIntro}</p>
              )}
              {"secondaryItems" in sec && sec.secondaryItems && (
                <ul className={`mt-2 list-disc space-y-1 text-slate-700 ${isArabic ? "pr-6" : "pl-6"}`}>
                  {sec.secondaryItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              {/* Paragraphs rendering */}
              {"paragraphs" in sec && sec.paragraphs &&
                sec.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className={
                      pIdx === 0
                        ? "mt-3"
                        : "italicSecond" in sec && sec.italicSecond
                        ? "mt-2 italic text-slate-700"
                        : "mt-2 text-slate-700"
                    }
                  >
                    {p}
                  </p>
                ))}

              {/* Outro text */}
              {sec.outro && (
                <p className={`mt-3 ${"outroBold" in sec && sec.outroBold ? "font-semibold text-slate-900" : "text-slate-700"}`}>
                  {sec.outro}
                </p>
              )}

              {/* Contact Information block */}
              {"isContact" in sec && sec.isContact && (
                <div
                  className={`mt-4 space-y-1 border-[#1262af] text-sm text-slate-800 ${
                    isArabic ? "border-r-2 pr-4" : "border-l-2 pl-4"
                  }`}
                >
                  <p className="font-bold text-slate-950">{t.contact.agencyName}</p>
                  <p>
                    {t.contact.emailLabel}{" "}
                    <a
                      href={`mailto:${t.contact.email}`}
                      className="text-[#1262af] hover:underline"
                      dir="ltr"
                    >
                      {t.contact.email}
                    </a>
                  </p>
                  <p>
                    {t.contact.phoneLabel}{" "}
                    <a
                      href="tel:+211926692952"
                      className="font-mono text-[#1262af] hover:underline"
                      dir="ltr"
                    >
                      {t.contact.phone}
                    </a>
                  </p>
                  <p>
                    {t.contact.websiteLabel}{" "}
                    <Link
                      href={t.contact.websiteUrl}
                      className="text-[#1262af] hover:underline"
                      dir="ltr"
                    >
                      {t.contact.website}
                    </Link>
                  </p>
                </div>
              )}
            </section>
          ))}
        </article>
      </main>

      <Footer language={language} />
    </div>
  );
}