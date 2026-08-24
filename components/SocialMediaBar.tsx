"use client";

import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export type Language = "en" | "ar";

interface SocialMediaBarProps {
  language?: Language;
}

interface SocialChannel {
  name: string;
  detail: string;
  href: string;
  ariaLabel: string;
  svg: ReactNode;
}

const socialChannelsByLang: Record<Language, SocialChannel[]> = {
  en: [
    {
      name: "WhatsApp",
      detail: "+211 926 692 952",
      href: "https://wa.me/+211926692952",
      ariaLabel: "Connect with us on WhatsApp",
      svg: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.978-.276-.1-.477-.15-.678.15-.2.301-.778.978-.954 1.179-.176.2-.351.226-.652.075-.301-.15-1.272-.469-2.423-1.496-.895-.798-1.5-1.784-1.676-2.085-.176-.301-.019-.464.132-.614.136-.135.301-.351.452-.527.15-.176.2-.301.301-.502.1-.2.05-.376-.025-.526-.075-.15-.678-1.635-.93-2.241-.244-.589-.493-.509-.678-.518-.176-.008-.376-.01-.577-.01-.2 0-.527.075-.803.376s-1.054 1.029-1.054 2.509 1.079 2.91 1.229 3.111c.15.2 2.123 3.242 5.143 4.547.719.311 1.28.497 1.718.636.722.23 1.378.197 1.898.12.579-.087 1.78-.727 2.031-1.43.251-.703.251-1.305.176-1.43-.075-.126-.276-.201-.577-.351z" />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.477 2 12c0 1.892.527 3.662 1.444 5.176L2 22l4.982-1.399A9.957 9.957 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.182c-1.628 0-3.143-.497-4.404-1.353l-.316-.214-3.265.916.916-3.18-.214-.34A8.143 8.143 0 0 1 3.818 12c0-4.519 3.663-8.182 8.182-8.182 4.519 0 8.182 3.663 8.182 8.182 0 4.519-3.663 8.182-8.182 8.182z"
          />
        </svg>
      ),
    },
    {
      name: "Instagram",
      detail: "@futuremindagency",
      href: "https://www.instagram.com/futuremindagency",
      ariaLabel: "Connect with us on Instagram",
      svg: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      detail: "Future Mind Agency",
      href: "https://www.facebook.com/share/18KXz27Wds/?mibextid=wwXIfr",
      ariaLabel: "Connect with us on Facebook",
      svg: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      name: "X",
      detail: "@futuremindagency",
      href: "https://x.com",
      ariaLabel: "Connect with us on X",
      svg: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
  ],
  ar: [
    {
      name: "واتساب",
      detail: "+211 926 692 952",
      href: "https://wa.me/+211926692952",
      ariaLabel: "تواصل معنا عبر واتساب",
      svg: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.978-.276-.1-.477-.15-.678.15-.2.301-.778.978-.954 1.179-.176.2-.351.226-.652.075-.301-.15-1.272-.469-2.423-1.496-.895-.798-1.5-1.784-1.676-2.085-.176-.301-.019-.464.132-.614.136-.135.301-.351.452-.527.15-.176.2-.301.301-.502.1-.2.05-.376-.025-.526-.075-.15-.678-1.635-.93-2.241-.244-.589-.493-.509-.678-.518-.176-.008-.376-.01-.577-.01-.2 0-.527.075-.803.376s-1.054 1.029-1.054 2.509 1.079 2.91 1.229 3.111c.15.2 2.123 3.242 5.143 4.547.719.311 1.28.497 1.718.636.722.23 1.378.197 1.898.12.579-.087 1.78-.727 2.031-1.43.251-.703.251-1.305.176-1.43-.075-.126-.276-.201-.577-.351z" />
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.477 2 12c0 1.892.527 3.662 1.444 5.176L2 22l4.982-1.399A9.957 9.957 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.182c-1.628 0-3.143-.497-4.404-1.353l-.316-.214-3.265.916.916-3.18-.214-.34A8.143 8.143 0 0 1 3.818 12c0-4.519 3.663-8.182 8.182-8.182 4.519 0 8.182 3.663 8.182 8.182 0 4.519-3.663 8.182-8.182 8.182z"
          />
        </svg>
      ),
    },
    {
      name: "إنستغرام",
      detail: "@futuremindagency",
      href: "https://www.instagram.com/futuremindagency",
      ariaLabel: "تواصل معنا عبر إنستغرام",
      svg: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: "فيسبوك",
      detail: "Future Mind Agency",
      href: "https://www.facebook.com/share/18KXz27Wds/?mibextid=wwXIfr",
      ariaLabel: "تواصل معنا عبر فيسبوك",
      svg: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      name: "إكس",
      detail: "@futuremindagency",
      href: "https://x.com",
      ariaLabel: "تواصل معنا عبر إكس",
      svg: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
  ],
};

export default function SocialMediaBar({ language = "en" }: SocialMediaBarProps) {
  const isArabic = language === "ar";
  const socialChannels = socialChannelsByLang[language];

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="relative border-b border-slate-200/80 bg-slate-50/50 px-4 py-6 sm:px-8 sm:py-8 lg:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {socialChannels.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.ariaLabel}
              className={`group flex cursor-pointer items-center justify-between gap-3 py-2 transition-all duration-200 ${
                isArabic ? "hover:-translate-x-1" : "hover:translate-x-1"
              }`}
            >
              <div className="flex min-w-0 items-center gap-3">
                {/* Round Brand Icon */}
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#1262af] shadow-xs transition-all duration-300 group-hover:scale-105 group-hover:bg-[#1262af] group-hover:text-white group-hover:shadow-md group-hover:shadow-[#1262af]/25">
                  {item.svg}
                </div>

                {/* Account Details */}
                <div className="min-w-0">
                  <p className="truncate text-xs font-bold text-slate-950 transition-colors duration-200 group-hover:text-[#1262af] sm:text-sm">
                    {item.name}
                  </p>
                  <p
                    dir={item.name === "WhatsApp" || item.name === "واتساب" ? "ltr" : undefined}
                    className={`truncate text-[11px] font-medium text-slate-500 sm:text-xs ${
                      isArabic && (item.name === "WhatsApp" || item.name === "واتساب") ? "text-right" : ""
                    }`}
                  >
                    {item.detail}
                  </p>
                </div>
              </div>

              {/* Subdued Arrow Indicator */}
              <ArrowUpRight
                className={`h-4 w-4 shrink-0 text-slate-300 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:text-[#1262af] ${
                  isArabic
                    ? "-scale-x-100 group-hover:-translate-x-0.5"
                    : "group-hover:translate-x-0.5"
                }`}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}