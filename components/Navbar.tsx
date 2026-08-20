"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import LogoWhite from "./LogoWhite";

interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Case Studies", href: "#case-studies" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 w-full pointer-events-none transition-all duration-500 ${
          isScrolled ? "pt-3.5 sm:pt-4" : "pt-5 sm:pt-6"
        }`}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 sm:px-10">
          
          {/* Scroll-Folding Capsule */}
          <motion.div
            layout
            transition={{
              type: "spring",
              stiffness: 380,
              damping: 32,
            }}
            className={`pointer-events-auto flex items-center transition-all duration-500 ${
              isScrolled
                ? "rounded-full border border-white/15 bg-[#03060d]/85 px-4 py-2 backdrop-blur-2xl shadow-2xl shadow-black/60 hover:border-white/30"
                : "w-full justify-between"
            }`}
          >
            {/* Logo (Always Visible & Wraps cleanly when scrolled) */}
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex shrink-0 items-center transition-opacity hover:opacity-90 active:scale-95"
            >
              <LogoWhite
                width={34}
                height={34}
                collapsed={isScrolled}
                className="transition-transform duration-300"
              />
            </Link>

            {/* Desktop Navigation Links (Folds away on scroll) */}
            <AnimatePresence mode="wait">
              {!isScrolled && (
                <motion.nav
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="hidden items-center gap-8 md:flex"
                >
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="group relative py-1.5 text-xs lg:text-sm font-medium text-slate-300 transition-colors duration-200 hover:text-white"
                    >
                      {link.label}
                      <span className="absolute bottom-0 left-0 h-0.5 w-0 rounded-full bg-blue-500 transition-all duration-300 group-hover:w-full" />
                    </Link>
                  ))}
                </motion.nav>
              )}
            </AnimatePresence>

            {/* Desktop Actions (Folds away on scroll) */}
            <AnimatePresence mode="wait">
              {!isScrolled && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="hidden items-center gap-4 sm:flex"
                >
                  <a
                    href="tel:+211920000000"
                    className="hidden items-center gap-2 text-xs text-slate-300 transition-colors hover:text-blue-400 lg:flex"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/5 text-blue-400">
                      <Phone className="h-3 w-3" />
                    </span>
                    <span className="font-mono text-[11px]">+211 920 000 000</span>
                  </a>

                  <Link
                    href="#contact"
                    className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-300 hover:bg-blue-500 active:scale-95"
                  >
                    <span>Book a Consultation</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Mobile Menu Toggle (Visible in Unscrolled State) */}
            {!isScrolled && (
              <div className="flex items-center gap-2 md:hidden">
                <Link
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-500"
                >
                  Contact
                </Link>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="Open menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-slate-300 backdrop-blur-md transition-all hover:bg-white/10 hover:text-white active:scale-95"
                >
                  <Menu className="h-4.5 w-4.5" />
                </button>
              </div>
            )}
          </motion.div>

          {/* Floating Mobile Trigger When Scrolled */}
          {isScrolled && (
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#03060d]/85 text-slate-300 backdrop-blur-2xl shadow-xl shadow-black/60 transition-all hover:bg-white/10 hover:text-white active:scale-95 md:hidden"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>
          )}

        </div>
      </header>

      {/* Full-Screen Phone Dimmer Overlay & Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* 1. Full-Screen Backdrop Dimmer */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-lg md:hidden"
            />

            {/* 2. Slide-In Mobile Menu Panel */}
            <motion.div
              initial={{ opacity: 0, y: -24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -24, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-4 top-5 z-50 max-h-[calc(100vh-2.5rem)] overflow-y-auto rounded-3xl border border-white/15 bg-[#06080e]/95 p-6 shadow-2xl backdrop-blur-3xl md:hidden"
            >
              {/* Header */}
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <Sparkles className="h-3.5 w-3.5 text-blue-400" />
                  <span>Healthcare Growth Agency</span>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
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
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition-all hover:bg-white/5 hover:text-white"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="h-4 w-4 text-slate-500" />
                  </Link>
                ))}
              </nav>

              {/* CTAs */}
              <div className="mt-5 flex flex-col gap-2.5 border-t border-white/10 pt-5">
                <a
                  href="tel:+211920000000"
                  className="flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 py-3 text-xs text-slate-200 transition-colors hover:bg-white/10"
                >
                  <Phone className="h-3.5 w-3.5 text-blue-400" />
                  <span className="font-mono">+211 920 000 000</span>
                </a>

                <Link
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-blue-600 py-3.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-500"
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