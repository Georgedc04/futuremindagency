"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Navbar, { Language } from "@/components/Navbar";

interface HeroProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const translations = {
  en: {
    headline: "Helping Healthcare Businesses",
    headlineHighlight: "Grow Online.",
    subtitle:
      "We help medical businesses build trust online, reach people who need care, and make appointments effortless.",
    whatsapp: "WhatsApp Us",
    contact: "Contact Us",
    whatsappAria: "Chat with Future Mind Agency on WhatsApp",
  },
  ar: {
    headline: "نساعد شركات الرعاية الصحية",
    headlineHighlight: "على النمو عبر الإنترنت.",
    subtitle:
      "نساعد الشركات الطبية على بناء الثقة عبر الإنترنت، والوصول إلى الأشخاص الذين يحتاجون إلى الرعاية، وتسهيل حجز المواعيد.",
    whatsapp: "تواصل معنا عبر واتساب",
    contact: "اتصل بنا",
    whatsappAria: "تواصل مع Future Mind Agency عبر واتساب",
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

const bgImages = [
  "https://res.cloudinary.com/jaxttczm/image/upload/f_auto,q_auto,w_1600/1",
  "https://res.cloudinary.com/jaxttczm/image/upload/f_auto,q_auto,w_1600/v1787173056/2.jpg",
];

export default function Hero({ language, onLanguageChange }: HeroProps) {
  const [currentBg, setCurrentBg] = useState(0);

  const t = translations[language];
  const isArabic = language === "ar";

  const handleNext = useCallback(() => {
    setCurrentBg((prev) => (prev + 1) % bgImages.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(handleNext, 7000);
    return () => clearInterval(timer);
  }, [handleNext]);

  return (
    <section className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-white text-slate-900">
      {/* Ambient Lighting & Image Carousel */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-tr from-white via-slate-50 to-blue-50/60" />
        <div className="absolute -right-28 -top-28 h-150 w-150 rounded-full bg-[#1262af]/15 blur-3xl transform-gpu" />
        <div className="absolute right-10 top-1/3 h-112.5 w-112.5 rounded-full bg-[#1262af]/10 blur-2xl transform-gpu" />

        {bgImages.map((src, idx) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              currentBg === idx ? "opacity-[0.05]" : "opacity-0"
            }`}
          >
            <Image
              src={src}
              alt="Healthcare clinic ambiance"
              fill
              priority={idx === 0}
              sizes="100vw"
              quality={75}
              draggable={false}
              className="select-none object-cover object-center"
            />
          </div>
        ))}
      </div>

      {/* Synchronized Navbar */}
      <Navbar language={language} onLanguageChange={onLanguageChange} />

      {/* Main Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 py-12 sm:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div
            className={`flex flex-col justify-center text-center lg:col-span-6 ${
              isArabic ? "lg:text-right" : "lg:text-left"
            }`}
          >
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-slate-950 sm:text-6xl lg:text-[4.1rem]">
              {t.headline}{" "}
              <span className="text-[#1262af]">{t.headlineHighlight}</span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm font-medium leading-relaxed text-slate-600 sm:text-base lg:mx-0 lg:text-lg">
              {t.subtitle}
            </p>

            <div
              className={`mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:justify-center ${
                isArabic ? "lg:justify-end" : "lg:justify-start"
              }`}
            >
              <a
                href="https://wa.me/211926692952"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.whatsappAria}
                className="group flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#1262af] px-7 text-sm font-bold text-white shadow-lg shadow-[#1262af]/25 transition-all duration-300 hover:bg-blue-600 active:scale-95 sm:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                <span>{t.whatsapp}</span>
              </a>

              <a
                href="/Contact"
                className="group flex h-12 w-full items-center justify-center gap-1.5 rounded-full border border-slate-300 bg-white/90 px-7 text-sm font-bold text-slate-800 shadow-sm backdrop-blur-md transition-all duration-300 hover:border-[#1262af] hover:bg-white hover:text-[#1262af] active:scale-95 sm:w-auto"
              >
                <span>{t.contact}</span>
                <ArrowUpRight
                  className={`h-4 w-4 text-slate-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1262af] ${
                    isArabic ? "-scale-x-100" : ""
                  }`}
                />
              </a>
            </div>
          </div>

          <div className="relative flex items-center justify-center lg:col-span-6">
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative flex w-full max-w-md items-center justify-center select-none sm:max-w-lg lg:max-w-none"
            >
              <div className="pointer-events-none absolute -inset-4 rounded-full bg-[#1262af]/50 blur-3xl transform-gpu" />

              <Image
                src="https://res.cloudinary.com/jaxttczm/image/upload/f_auto,q_auto,w_1000/v1787175410/Hero.png"
                alt="MyHospital.com Interactive Preview"
                width={780}
                height={600}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={95}
                draggable={false}
                className="pointer-events-none relative z-10 h-auto w-full select-none object-contain drop-shadow-xl"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* Carousel Dots */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl justify-center px-4 pb-8 sm:justify-start sm:px-8">
        <div className="flex items-center gap-2">
          {bgImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentBg(idx)}
              aria-label={`Switch background image ${idx + 1}`}
              className="group cursor-pointer py-2 focus:outline-none"
            >
              <div
                className={`h-1.5 rounded-full transition-all duration-500 ease-out ${
                  currentBg === idx
                    ? "w-8 bg-[#1262af] shadow-md shadow-[#1262af]/40"
                    : "w-2.5 bg-slate-300 group-hover:bg-slate-400"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}