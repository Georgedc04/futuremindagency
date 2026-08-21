"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import Logo from "@/components/Logo";

interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Case Studies", href: "/#case-studies" },
  { label: "Why Us", href: "/#why-us" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // RAF-throttled scroll handler to prevent mobile frame drops
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 25);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll smoothly
  useEffect(() => {
    if (mobileMenuOpen) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const closeMenu = useCallback(() => setMobileMenuOpen(false), []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 ease-out ${
          isScrolled ? "pt-3 sm:pt-4" : "pt-4 sm:pt-6"
        }`}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-12">
          
          {/* Main Navigation Bar */}
          <div
            className={`flex items-center transition-all duration-300 ease-out transform-gpu ${
              isScrolled
                ? "w-auto rounded-full border border-slate-200/80 bg-white/90 px-3.5 py-1.5 shadow-lg shadow-slate-200/50 backdrop-blur-md"
                : "w-full justify-between bg-transparent"
            }`}
          >
            {/* Collapsible Brand Logo */}
            <Link
              href="/"
              onClick={closeMenu}
              className="flex shrink-0 items-center transition-transform hover:opacity-90 active:scale-95"
            >
              <Logo
                width={34}
                height={34}
                collapsed={isScrolled}
                className="transition-transform duration-300"
              />
            </Link>

            {/* Desktop Navigation Links */}
            <nav
              className={`hidden items-center transition-all duration-300 md:flex ${
                isScrolled
                  ? "pointer-events-none max-w-0 opacity-0 overflow-hidden"
                  : "max-w-xl gap-8 opacity-100"
              }`}
            >
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="group relative py-1 text-xs font-semibold text-slate-700 transition-colors duration-200 hover:text-[#1262af] lg:text-sm"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 h-0.5 w-0 rounded-full bg-[#1262af] transition-all duration-300 group-hover:w-full" />
                </Link>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div
              className={`hidden items-center transition-all duration-300 sm:flex ${
                isScrolled
                  ? "pointer-events-none max-w-0 opacity-0 overflow-hidden"
                  : "gap-4 opacity-100"
              }`}
            >
              <a
                href="tel:+211920000000"
                className="hidden items-center gap-2 text-xs font-medium text-slate-700 transition-colors hover:text-[#1262af] lg:flex"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-[#1262af]">
                  <Phone className="h-3.5 w-3.5" />
                </span>
                <span className="font-mono text-xs">+211 920 000 000</span>
              </a>

              <Link
                href="/#contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[#1262af] px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-[#1262af]/25 transition-all duration-300 hover:bg-blue-600 active:scale-95"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Mobile Actions Inside Unscrolled State */}
            {!isScrolled && (
              <div className="flex items-center gap-2 md:hidden">
                <Link
                  href="/#contact"
                  onClick={closeMenu}
                  className="rounded-full bg-[#1262af] px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-blue-600"
                >
                  Contact
                </Link>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="Open menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-800 shadow-xs transition-colors hover:bg-slate-50 active:scale-95"
                >
                  <Menu className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Floating Mobile Trigger when Scrolled */}
          {isScrolled && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white/90 text-slate-800 shadow-lg shadow-slate-200/50 backdrop-blur-md transition-all hover:bg-slate-50 active:scale-95 md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          )}

        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop Dimmer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
              className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm md:hidden"
            />

            {/* Mobile Menu Panel */}
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="fixed inset-x-4 top-4 z-50 max-h-[calc(100vh-2rem)] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 text-slate-900 shadow-2xl transform-gpu md:hidden"
            >
              {/* Header */}
              <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1262af]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span className="text-xs">Healthcare Growth Agency</span>
                </div>

                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close menu"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 active:scale-95"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={closeMenu}
                    className="flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-blue-50 hover:text-[#1262af]"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="h-4 w-4 text-slate-400" />
                  </Link>
                ))}
              </nav>

              {/* Actions */}
              <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
                <a
                  href="tel:+211920000000"
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 py-3 text-xs font-medium text-slate-800 transition-colors hover:border-[#1262af] hover:bg-white"
                >
                  <Phone className="h-3.5 w-3.5 text-[#1262af]" />
                  <span className="font-mono text-xs">+211 920 000 000</span>
                </a>

                <Link
                  href="/#contact"
                  onClick={closeMenu}
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-[#1262af] py-3 text-xs font-bold text-white shadow-md shadow-[#1262af]/25 transition-all hover:bg-blue-600 active:scale-98"
                >
                  <span>Book a Consultation</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}