"use client";

import { useState } from "react";
import { Mail, Phone, Globe, ArrowRight, Send, CheckCircle2 } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";

import enContact from "@/messages/en/contact.json";
import arContact from "@/messages/ar/contact.json";

export type Language = "en" | "ar";

interface ContactProps {
  language?: Language;
  onLanguageChange?: (lang: Language) => void;
}

const translations = {
  en: enContact,
  ar: arContact,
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

export default function Contact({
  language: controlledLanguage,
  onLanguageChange,
}: ContactProps) {
  const [internalLanguage, setInternalLanguage] = useState<Language>("en");
  const activeLanguage = controlledLanguage ?? internalLanguage;

  const handleLanguageChange = (lang: Language) => {
    if (onLanguageChange) {
      onLanguageChange(lang);
    } else {
      setInternalLanguage(lang);
    }
  };

  const isArabic = activeLanguage === "ar";
  const t = translations[activeLanguage];

  const [selectedServiceIndex, setSelectedServiceIndex] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      dir={isArabic ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-white px-4 py-16 transition-all duration-200 sm:px-8 sm:py-24 lg:px-12"
    >
      {/* Soft Ambient Radial Light */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div className="h-96 w-175 rounded-full bg-[#1262af]/5 blur-3xl transform-gpu" />
      </div>

      <div className="mx-auto max-w-6xl">
        {/* Header with Language Toggle */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#1262af]">
              {t.tag}
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
              {t.headline}{" "}
              <span className="text-[#1262af]">{t.headlineHighlight}</span>
            </h2>
            <p className="mt-4 text-sm font-medium leading-relaxed text-slate-600 sm:text-base lg:text-lg">
              {t.subtitle}
            </p>
          </div>

          {/* Interactive 3D Toggle */}
          <div className="shrink-0 self-start sm:self-center">
            <LanguageSwitcher
              language={activeLanguage}
              onChange={handleLanguageChange}
            />
          </div>
        </div>

        {/* Main 2-Column Content */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Interactive Form (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-slate-950 sm:text-2xl">
                {t.form.title}
              </h3>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                {t.form.subtitle}
              </p>
            </div>

            {submitted ? (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-8 text-center text-emerald-950">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                <h4 className="mt-4 text-lg font-bold">{t.form.successTitle}</h4>
                <p className="mt-2 text-sm text-emerald-700">
                  {t.form.successMessage}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name & Business Name */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      {t.form.nameLabel}
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      placeholder={t.form.namePlaceholder}
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 transition-all placeholder:text-slate-400 focus:border-[#1262af] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1262af]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="business"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      {t.form.businessLabel}
                    </label>
                    <input
                      type="text"
                      id="business"
                      required
                      placeholder={t.form.businessPlaceholder}
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 transition-all placeholder:text-slate-400 focus:border-[#1262af] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1262af]/15"
                    />
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      {t.form.emailLabel}
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      placeholder={t.form.emailPlaceholder}
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 transition-all placeholder:text-slate-400 focus:border-[#1262af] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1262af]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      {t.form.phoneLabel}
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      placeholder={t.form.phonePlaceholder}
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 transition-all placeholder:text-slate-400 focus:border-[#1262af] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1262af]/15"
                    />
                  </div>
                </div>

                {/* Service Selection */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    {t.form.serviceSectionLabel}
                  </label>
                  <p className="mt-1 text-xs text-slate-500">
                    {t.form.serviceSectionSubtitle}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {t.form.serviceOptions.map((service, idx) => {
                      const active = selectedServiceIndex === idx;
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() => setSelectedServiceIndex(idx)}
                          className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
                            active
                              ? "bg-[#1262af] text-white shadow-md shadow-[#1262af]/25"
                              : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#1262af]/40 hover:bg-white hover:text-[#1262af]"
                          }`}
                        >
                          {service}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Project Details Textarea */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700"
                  >
                    {t.form.messageLabel}
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    placeholder={t.form.messagePlaceholder}
                    className="mt-2 w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 transition-all placeholder:text-slate-400 focus:border-[#1262af] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1262af]/15"
                  />
                </div>

                {/* Submit Action */}
                <div>
                  <button
                    type="submit"
                    className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#1262af] px-8 text-sm font-bold text-white shadow-lg shadow-[#1262af]/25 transition-all duration-200 hover:bg-blue-600 active:scale-98 sm:w-auto"
                  >
                    <span>{t.form.submitBtn}</span>
                    <Send
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isArabic
                          ? "-scale-x-100 group-hover:-translate-x-1"
                          : "group-hover:translate-x-1"
                      }`}
                    />
                  </button>
                  <p className="mt-2.5 text-xs text-slate-500">
                    {t.form.submitNote}
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right: Direct Information & Fast WhatsApp Channel (5 Cols) */}
          <div
            className={`flex flex-col justify-between space-y-10 border-t border-slate-200 pt-10 lg:col-span-5 lg:border-t-0 lg:pt-0 ${
              isArabic ? "lg:border-r lg:pr-12" : "lg:border-l lg:pl-12"
            }`}
          >
            {/* Direct WhatsApp Box */}
            <div>
              <h3 className="text-xl font-bold text-slate-950">
                {t.whatsappBox.title}
              </h3>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                {t.whatsappBox.subtitle}
              </p>

              <a
                href="https://wa.me/211926692952"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.whatsappBox.ariaLabel}
                className="group mt-4 inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-emerald-600 px-6 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 transition-all duration-200 hover:bg-emerald-500 active:scale-98"
              >
                <WhatsAppIcon className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" />
                <span>{t.whatsappBox.button}</span>
                <ArrowRight
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isArabic
                      ? "rotate-180 group-hover:-translate-x-1"
                      : "group-hover:translate-x-1"
                  }`}
                />
              </a>
            </div>

            {/* Direct Contact Information */}
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                {t.contactInfo.title}
              </h4>

              <div className="mt-4 space-y-3">
                <a
                  href={`mailto:${t.contactInfo.email}`}
                  className="group flex items-center gap-3 text-sm font-medium text-slate-700 transition-colors hover:text-[#1262af]"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#1262af] transition-colors group-hover:bg-[#1262af] group-hover:text-white">
                    <Mail className="h-4 w-4" />
                  </div>
                  <span className="truncate" dir="ltr">
                    {t.contactInfo.email}
                  </span>
                </a>

                <a
                  href="https://wa.me/211926692952"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-sm font-medium text-slate-700 transition-colors hover:text-[#1262af]"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#1262af] transition-colors group-hover:bg-[#1262af] group-hover:text-white">
                    <Phone className="h-4 w-4" />
                  </div>
                  <span className="font-mono" dir="ltr">
                    {t.contactInfo.phone}
                  </span>
                </a>

                <a
                  href="https://futuremindagency.com"
                  className="group flex items-center gap-3 text-sm font-medium text-slate-700 transition-colors hover:text-[#1262af]"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#1262af] transition-colors group-hover:bg-[#1262af] group-hover:text-white">
                    <Globe className="h-4 w-4" />
                  </div>
                  <span dir="ltr">{t.contactInfo.website}</span>
                </a>
              </div>
            </div>

            {/* Value Statement */}
            <div className="border-t border-slate-200 pt-6">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#1262af]">
                {t.goal.tag}
              </span>
              <p className="mt-1 text-lg font-extrabold text-slate-950 sm:text-xl">
                {t.goal.statement}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}