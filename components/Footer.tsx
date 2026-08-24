"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Phone, Mail, MapPin, ChevronRight } from "lucide-react";
import LogoWhite from "@/components/LogoWhite";

export type Language = "en" | "ar";

interface FooterProps {
  language?: Language;
}

interface SocialIcon {
  name: string;
  href: string;
  ariaLabel: string;
  svg: ReactNode;
}

const socialIconsByLang: Record<Language, SocialIcon[]> = {
  en: [
    {
      name: "WhatsApp",
      href: "https://wa.me/211926692952",
      ariaLabel: "Visit our WhatsApp",
      svg: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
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
      href: "https://instagram.com",
      ariaLabel: "Visit our Instagram",
      svg: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      href: "https://facebook.com",
      ariaLabel: "Visit our Facebook",
      svg: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      name: "X",
      href: "https://x.com",
      ariaLabel: "Visit our X page",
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
      href: "https://wa.me/211926692952",
      ariaLabel: "زيارة صفحة واتساب",
      svg: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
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
      href: "https://instagram.com",
      ariaLabel: "زيارة صفحة إنستغرام",
      svg: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: "فيسبوك",
      href: "https://facebook.com",
      ariaLabel: "زيارة صفحة فيسبوك",
      svg: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      name: "إكس",
      href: "https://x.com",
      ariaLabel: "زيارة صفحة إكس",
      svg: (
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
  ],
};

const navigationLinksByLang = {
  en: [
    { name: "Problems We Fix", href: "/#problem" },
    { name: "System Deliverables", href: "/#deliverables" },
    { name: "How It Works", href: "/#process" },
    { name: "Real Results", href: "/#case-studies" },
    { name: "Who We Help", href: "/#who-we-help" },
    { name: "Why Future Mind", href: "/#why-us" },
  ],
  ar: [
    { name: "المشاكل التي نحلها", href: "/#problem" },
    { name: "مخرجات النظام", href: "/#deliverables" },
    { name: "كيف نعمل", href: "/#process" },
    { name: "نتائج حقيقية", href: "/#case-studies" },
    { name: "من نساعد", href: "/#who-we-help" },
    { name: "لماذا فيوتشر مايند", href: "/#why-us" },
  ],
};

const servicesLinksByLang = {
  en: [
    { name: "Medical Website Development", href: "/#deliverables" },
    { name: "24/7 Patient Booking Engine", href: "/#deliverables" },
    { name: "Local Google Maps Ranking", href: "/#process" },
    { name: "WhatsApp Intake System", href: "/#deliverables" },
    { name: "Doctor Profile Showcase", href: "/#who-we-help" },
  ],
  ar: [
    { name: "تطوير المواقع الطبية", href: "/#deliverables" },
    { name: "محرك حجز المرضى 24/7", href: "/#deliverables" },
    { name: "تصدر خرائط Google المحلية", href: "/#process" },
    { name: "نظام استقبال واتساب", href: "/#deliverables" },
    { name: "عرض الملف التعريفي للأطباء", href: "/#who-we-help" },
  ],
};

const translations = {
  en: {
    description:
      "We help healthcare clinics, specialist doctors, and diagnostic centers convert online traffic into confirmed patient appointments.",
    connectWithUs: "Connect With Us",
    navigation: "Navigation",
    healthcareSystems: "Healthcare Systems",
    directContact: "Direct Contact",
    location: "Gudele, Juba, South Sudan.",
    ctaBtn: "Book Free Consultation",
    allRightsReserved: "Future Mind Agency. All rights reserved.",
    privacyPolicy: "Privacy Policy",
    termsOfService: "Terms of Service",
    refundPolicy: "Refund Policy",
    cookiePolicy: "Cookie Policy",
  },
  ar: {
    description:
      "نساعد العيادات الطبية والأطباء الأخصائيين ومراكز التشخيص على تحويل الزوار عبر الإنترنت إلى مواعيد مؤكدة للمرضى.",
    connectWithUs: "تواصل معنا",
    navigation: "التنقل",
    healthcareSystems: "الأنظمة الطبية",
    directContact: "الاتصال المباشر",
    location: "قوديلي، جوبا، جنوب السودان.",
    ctaBtn: "احجز استشارة مجانية",
    allRightsReserved: "وكالة فيوتشر مايند. جميع الحقوق محفوظة.",
    privacyPolicy: "سياسة الخصوصية",
    termsOfService: "شروط الخدمة",
    refundPolicy: "سياسة الاسترداد",
    cookiePolicy: "سياسة ملفات تعريف الارتباط",
  },
};

export default function Footer({ language = "en" }: FooterProps) {
  const isArabic = language === "ar";
  const t = translations[language];
  const socialIcons = socialIconsByLang[language];
  const navigationLinks = navigationLinksByLang[language];
  const servicesLinks = servicesLinksByLang[language];

  return (
    <footer
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full overflow-hidden bg-[#1262af] pt-16 pb-12 text-white"
    >
      {/* Subtle Ambient Light */}
      <div className="pointer-events-none absolute -bottom-24 left-1/2 z-0 h-96 w-175 -translate-x-1/2 rounded-full bg-white/10 blur-3xl transform-gpu" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-12">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          
          {/* Column 1: Brand & Socials (4 Cols) */}
          <div className="space-y-4 lg:col-span-4">
            <Link 
              href="/" 
              className="inline-block cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95"
            >
              <LogoWhite />
            </Link>

            <p className="max-w-sm text-xs font-medium leading-relaxed text-blue-100 sm:text-sm">
              {t.description}
            </p>

            {/* Social Icons */}
            <div className="pt-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-200">
                {t.connectWithUs}
              </span>
              <div className="mt-2.5 flex items-center gap-2">
                {socialIcons.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.ariaLabel}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-[#1262af] hover:shadow-lg hover:shadow-black/10 active:scale-90"
                  >
                    {item.svg}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Navigation Links (2 Cols) */}
          <div className="space-y-3 lg:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.navigation}
            </h4>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              {navigationLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`group flex cursor-pointer items-center py-1 font-medium text-blue-100 transition-all duration-200 hover:text-white ${
                      isArabic ? "hover:-translate-x-1.5" : "hover:translate-x-1.5"
                    }`}
                  >
                    <ChevronRight
                      className={`h-3 w-3 shrink-0 text-white opacity-0 transition-all duration-200 group-hover:opacity-100 ${
                        isArabic ? "ml-1 rotate-180" : "mr-1"
                      }`}
                    />
                    <span className="underline-offset-4 group-hover:underline">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Healthcare Systems (3 Cols) */}
          <div className="space-y-3 lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.healthcareSystems}
            </h4>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              {servicesLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className={`group flex cursor-pointer items-center py-1 font-medium text-blue-100 transition-all duration-200 hover:text-white ${
                      isArabic ? "hover:-translate-x-1.5" : "hover:translate-x-1.5"
                    }`}
                  >
                    <ChevronRight
                      className={`h-3 w-3 shrink-0 text-white opacity-0 transition-all duration-200 group-hover:opacity-100 ${
                        isArabic ? "ml-1 rotate-180" : "mr-1"
                      }`}
                    />
                    <span className="underline-offset-4 group-hover:underline">{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact (3 Cols) */}
          <div className="space-y-3 lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.directContact}
            </h4>
            
            <div className="space-y-2 text-xs sm:text-sm">
              {/* Phone */}
              <a
                href="tel:+211926692952"
                className="group flex cursor-pointer items-center gap-2.5 rounded-xl border border-transparent p-1.5 font-medium text-blue-50 transition-all duration-200 hover:border-white/20 hover:bg-white/10 hover:text-white"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white transition-colors group-hover:bg-white group-hover:text-[#1262af]">
                  <Phone className="h-3.5 w-3.5" />
                </div>
                <span className="font-mono whitespace-nowrap group-hover:underline" dir="ltr">
                  +211 926 692 952
                </span>
              </a>

              {/* Email */}
              <a
                href="mailto:futuremindagency@gmail.com"
                className="group flex cursor-pointer items-center gap-2.5 rounded-xl border border-transparent p-1.5 font-medium text-blue-50 transition-all duration-200 hover:border-white/20 hover:bg-white/10 hover:text-white"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white transition-colors group-hover:bg-white group-hover:text-[#1262af]">
                  <Mail className="h-3.5 w-3.5" />
                </div>
                <span className="whitespace-nowrap group-hover:underline" dir="ltr">
                  futuremindagency@gmail.com
                </span>
              </a>

              {/* Location */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=4.867210176849235%2C31.539370798251138"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-1.5 font-medium text-blue-100 transition-colors hover:text-white"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white">
                  <MapPin className="h-3.5 w-3.5" />
                </div>

                <span className="whitespace-nowrap">
                  {t.location}
                </span>
              </a>
            </div>

            {/* CTA Button */}
            <div className="pt-2">
              <Link
                href="/#contact"
                className="group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-[#1262af] shadow-md shadow-black/10 transition-all duration-200 hover:bg-blue-50 active:scale-95 sm:text-sm"
              >
                <span>{t.ctaBtn}</span>
                <ArrowRight
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    isArabic
                      ? "rotate-180 group-hover:-translate-x-1"
                      : "group-hover:translate-x-1"
                  }`}
                />
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/20 pt-8 text-xs font-medium text-blue-100 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {t.allRightsReserved}
          </p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <Link 
              href="/privacy-policy" 
              className="cursor-pointer transition-colors duration-200 hover:text-white hover:underline"
            >
              {t.privacyPolicy}
            </Link>
            <Link 
              href="/TermsOfService" 
              className="cursor-pointer transition-colors duration-200 hover:text-white hover:underline"
            >
              {t.termsOfService}
            </Link>
            <Link 
              href="/refund-policy" 
              className="cursor-pointer transition-colors duration-200 hover:text-white hover:underline"
            >
              {t.refundPolicy}
            </Link>
            <Link 
              href="/cookie-policy" 
              className="cursor-pointer transition-colors duration-200 hover:text-white hover:underline"
            >
              {t.cookiePolicy}
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}