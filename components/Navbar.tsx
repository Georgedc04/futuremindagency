"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ArrowRight, Sparkles } from "lucide-react";
import Logo from "@/components/Logo";
import LanguageSwitcher from "./LanguageSwitcher";

export type Language = "en" | "ar";

export interface NavbarProps {
  language?: Language;
  onLanguageChange?: (language: Language) => void;
}

interface NavLink {
  label: string;
  href: string;
}

const translations = {
  en: {
    nav: {
      home: "Home",
      services: "Services",
      caseStudies: "Case Studies",
      whyUs: "Why Us",
      contact: "Contact",
    },
    phone: "+211 926 692 952",
    consultation: "Book Consultation",
    mobileHeader: "Healthcare Growth Agency",
    language: "العربية",
  },
  ar: {
    nav: {
      home: "الرئيسية",
      services: "الخدمات",
      caseStudies: "دراسات الحالة",
      whyUs: "لماذا نحن",
      contact: "اتصل بنا",
    },
    phone: "+211 926 692 952",
    consultation: "احجز استشارة",
    mobileHeader: "وكالة نمو الرعاية الصحية",
    language: "English",
  },
};

export default function Navbar({
  language: controlledLanguage,
  onLanguageChange,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [uncontrolledLanguage, setUncontrolledLanguage] = useState<Language>("en");

  // Determine active language from props or local state
  const language = controlledLanguage ?? uncontrolledLanguage;
  const isArabic = language === "ar";

  const handleLanguageChange = useCallback(
    (newLang: Language) => {
      if (onLanguageChange) {
        onLanguageChange(newLang);
      } else {
        setUncontrolledLanguage(newLang);
      }
    },
    [onLanguageChange]
  );

  const t = useMemo(() => translations[language], [language]);

  const navLinks: NavLink[] = useMemo(
    () => [
      { label: t.nav.home, href: "/" },
      { label: t.nav.services, href: "/#services" },
      { label: t.nav.caseStudies, href: "/#case-studies" },
      { label: t.nav.whyUs, href: "/#why-us" },
      { label: t.nav.contact, href: "/#contact" },
    ],
    [t]
  );

  // Optimized passive scroll listener
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll on mobile menu
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const closeMenu = useCallback(() => setMobileMenuOpen(false), []);

  return (
    <>
      <header
        dir={isArabic ? "rtl" : "ltr"}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out ${
          isScrolled ? "py-2.5 sm:py-3.5" : "py-4 sm:py-6"
        }`}
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          {/* Main Morphing Navigation Bar */}
          <div
            className={`flex items-center justify-between transition-all duration-300 ${
              isScrolled
                ? "rounded-full border border-slate-200/90 bg-white/85 px-3.5 py-2 shadow-[0_8px_30px_rgb(0,0,0,0.07)] backdrop-blur-xl sm:px-5"
                : "bg-transparent px-2"
            }`}
          >
            {/* Brand Logo */}
            <Link
              href="/"
              onClick={closeMenu}
              className="flex shrink-0 items-center transition-transform duration-200 hover:scale-[1.02] active:scale-95"
            >
              <Logo
                width={32}
                height={32}
                collapsed={isScrolled}
                className="transition-all duration-300"
              />
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden items-center gap-6 md:flex lg:gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group relative py-1 text-xs font-semibold text-slate-700 transition-colors duration-200 hover:text-[#1262af] lg:text-sm"
                >
                  {link.label}
                  <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-[#1262af] transition-transform duration-300 ease-out group-hover:scale-x-100" />
                </Link>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden items-center gap-3 sm:flex lg:gap-4">
              <LanguageSwitcher
                language={language}
                onChange={handleLanguageChange}
              />

              {/* Direct Call Link */}
              <a
                href="tel:+211926692952"
                className="hidden items-center gap-2 rounded-full border border-slate-200/80 bg-slate-100/60 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#1262af]/40 hover:bg-white hover:text-[#1262af] xl:flex"
              >
                <Phone className="h-3 w-3 text-[#1262af]" />
                <span className="font-mono text-xs">{t.phone}</span>
              </a>

              {/* Primary Consultation Action */}
              <Link
                href="/#contact"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-linear-to-r from-[#1262af] to-[#0e4d8b] px-4 py-2 text-xs font-bold text-white shadow-[0_4px_14px_rgba(18,98,175,0.3)] transition-all duration-300 hover:shadow-[0_6px_20px_rgba(18,98,175,0.45)] hover:brightness-105 active:scale-95 sm:px-5 sm:py-2.5"
              >
                <span>{t.consultation}</span>
                <ArrowRight
                  className={`h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 ${
                    isArabic ? "rotate-180 group-hover:-translate-x-1" : ""
                  }`}
                />
              </Link>
            </div>

            {/* Mobile Actions Container */}
            <div className="flex items-center gap-2 md:hidden">
              <LanguageSwitcher
                language={language}
                onChange={handleLanguageChange}
              />

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/90 bg-white/90 text-slate-700 shadow-xs transition-transform active:scale-90"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Modal Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            {/* Backdrop Blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
              className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
            />

            {/* Floating Drawer Surface */}
            <motion.div
              dir={isArabic ? "rtl" : "ltr"}
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative mx-3.5 mt-3 max-h-[calc(100vh-2rem)] overflow-y-auto rounded-3xl border border-slate-200/90 bg-white/95 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.15)] backdrop-blur-2xl will-change-transform"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#1262af]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{t.mobileHeader}</span>
                </div>

                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close menu"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 active:scale-95"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="mt-3 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-blue-50/80 hover:text-[#1262af]"
                  >
                    <span>{link.label}</span>
                    <ArrowRight
                      className={`h-4 w-4 text-slate-400 ${
                        isArabic ? "rotate-180" : ""
                      }`}
                    />
                  </Link>
                ))}
              </nav>

              {/* Call-To-Actions */}
              <div className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                <a
                  href="tel:+211926692952"
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 py-3 text-xs font-semibold text-slate-800 transition-colors active:scale-98"
                >
                  <Phone className="h-3.5 w-3.5 text-[#1262af]" />
                  <span className="font-mono text-xs">{t.phone}</span>
                </a>

                <Link
                  href="/#contact"
                  onClick={closeMenu}
                  className="flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#1262af] to-[#0e4d8b] py-3 text-xs font-bold text-white shadow-md shadow-[#1262af]/25 transition-all active:scale-98"
                >
                  <span>{t.consultation}</span>
                  <ArrowRight
                    className={`h-3.5 w-3.5 ${isArabic ? "rotate-180" : ""}`}
                  />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}