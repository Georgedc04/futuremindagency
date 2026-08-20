"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { MessageCircle, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";

const bgImages = [
  "https://res.cloudinary.com/jaxttczm/image/upload/f_auto,q_auto/1",
  "https://res.cloudinary.com/jaxttczm/image/upload/v1787173056/2.jpg",
  "https://res.cloudinary.com/jaxttczm/image/upload/v1787173056/2.jpg",
];

export default function AgencyHero() {
  const [currentBg, setCurrentBg] = useState(0);

  const handleNext = useCallback(() => {
    setCurrentBg((prev) => (prev + 1) % bgImages.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(handleNext, 7000);
    return () => clearInterval(timer);
  }, [handleNext]);

  return (
    <section className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#03060d] text-white">
      {/* Dynamic Background Image Crossfade Only */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentBg}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={bgImages[currentBg]}
              alt="Background ambience"
              fill
              priority={currentBg === 0}
              sizes="100vw"
              quality={70}
              unoptimized
              draggable={false}
              className="select-none object-cover object-center opacity-15 brightness-50"
            />
          </motion.div>
        </AnimatePresence>

        {/* Ambient Dark Gradient Overlays */}
        <div className="absolute inset-0 bg-linear-to-t from-[#03060d] via-[#03060d]/80 to-[#03060d]/40" />
        <div className="absolute top-1/3 left-1/4 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[140px]" />
      </div>

      {/* Navbar */}
      <Navbar />

      {/* Main Studio Content */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-6 py-12 sm:px-10 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          
          {/* Left Column: Static Clean Typography & CTAs */}
          <div className="flex flex-col justify-center lg:col-span-7">


            {/* Bold Headline */}
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.25rem]">
              Helping Healthcare Businesses{" "}
              <span className="text-blue-500">Grow Online.</span>
            </h1>

            {/* Unbold Subtitle */}
            <p className="mt-6 max-w-xl text-base font-normal leading-relaxed tracking-normal text-slate-400 sm:text-lg">
              We help medical businesses build trust online, reach people who need care, and make appointments easier.
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="https://wa.me/211920000000"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Future Mind Agency on WhatsApp"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-blue-600 px-6 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-300 hover:bg-blue-500 hover:shadow-blue-500/35 active:scale-95"
              >
                <MessageCircle className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href="mailto:hello@futuremindagency.com"
                className="group inline-flex h-12 items-center justify-center gap-1.5 rounded-full bg-white/5 px-7 text-sm font-medium text-slate-300 backdrop-blur-xl transition-all duration-300 hover:bg-white/10 hover:text-white active:scale-95"
              >
                <span>Email Us</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-slate-300" />
              </a>
            </div>
          </div>

          {/* Right Column: Floating Artwork Sticker */}
          <div className="relative flex items-center justify-center lg:col-span-5">
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-full max-w-sm select-none sm:max-w-md lg:max-w-none"
            >
              {/* Radial Blur Glow */}
              <div className="pointer-events-none absolute -inset-6 rounded-full bg-blue-500/15 blur-3xl" />

              <Image
                src="https://res.cloudinary.com/jaxttczm/image/upload/f_auto,q_auto/v1787175410/Hero.png"
                alt="MyHospital.com Interactive Preview"
                width={700}
                height={550}
                priority
                unoptimized
                draggable={false}
                className="pointer-events-none relative z-10 h-auto w-full select-none object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.6)]"
              />
            </motion.div>
          </div>

        </div>
      </div>

      {/* Subtle Bottom Ambient Indicators */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl justify-start px-6 pb-8 sm:px-10">
        <div className="flex items-center gap-2">
          {bgImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentBg(idx)}
              aria-label={`Switch background image ${idx + 1}`}
              className="group cursor-pointer py-2 focus:outline-none"
            >
              <div
                className={`h-1 rounded-full transition-all duration-500 ease-out ${
                  currentBg === idx
                    ? "w-8 bg-blue-500 shadow-sm shadow-blue-500/50"
                    : "w-2 bg-white/20 group-hover:bg-white/40"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}