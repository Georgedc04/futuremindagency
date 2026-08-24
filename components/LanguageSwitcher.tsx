"use client";

import React, { useRef, useState, useCallback } from "react";

type Language = "en" | "ar";

interface LanguageSwitcherProps {
  language: Language;
  onChange: (language: Language) => void;
}

export default function LanguageSwitcher({
  language,
  onChange,
}: LanguageSwitcherProps) {
  const isArabic = language === "ar";

  const containerRef = useRef<HTMLDivElement>(null);

  const [tilt, setTilt] = useState({
    x: 0,
    y: 0,
  });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();

      const x =
        ((e.clientX - rect.left) / rect.width) * 2 - 1;

      const y =
        ((e.clientY - rect.top) / rect.height) * 2 - 1;

      setTilt({
        x: y * -5,
        y: x * 5,
      });
    },
    []
  );

  const handleMouseLeave = useCallback(() => {
    setTilt({
      x: 0,
      y: 0,
    });
  }, []);

  return (
    <div
      dir="ltr"
      style={{ perspective: "600px" }}
      className="inline-block select-none"
    >
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transformStyle: "preserve-3d",
        }}
        className="group relative flex h-8 w-37 items-center rounded-full border border-slate-200/90 bg-slate-100 p-1 shadow-[inset_0_2px_4px_rgba(0,0,0,0.05),0_2px_6px_rgba(0,0,0,0.04)] transition-all duration-200 ease-out will-change-transform hover:border-[#1262af]/40 hover:shadow-[0_4px_12px_-2px_rgba(18,98,175,0.18)]"
      >
        {/* Sliding Thumb */}
        <span
          aria-hidden="true"
          style={{
            transform: isArabic
              ? "translate3d(70px, 0, 8px)"
              : "translate3d(0, 0, 8px)",
          }}
          className="pointer-events-none absolute left-1 top-1 h-6 w-17.5 rounded-full bg-linear-to-b from-[#1875d1] to-[#1262af] shadow-[0_2px_6px_rgba(18,98,175,0.35),0_1px_2px_rgba(0,0,0,0.1)] transition-transform duration-200 ease-out"
        >
          <span className="absolute inset-x-1 top-0.5 h-px rounded-full bg-white/40" />
        </span>

        {/* English */}
        <button
          type="button"
          onClick={() => onChange("en")}
          aria-label="Switch to English"
          style={{
            transform: "translateZ(12px)",
          }}
          className={`relative z-10 flex h-6 w-17.5 items-center justify-center text-[11px] font-bold leading-none tracking-tight transition-colors duration-200 ${
            !isArabic
              ? "text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)]"
              : "text-slate-500 hover:text-[#1262af]"
          }`}
        >
          English
        </button>

        {/* Arabic */}
        <button
          type="button"
          onClick={() => onChange("ar")}
          aria-label="Switch to Arabic"
          style={{
            transform: "translateZ(12px)",
          }}
          className={`relative z-10 flex h-6 w-17.5 items-center justify-center text-[11px] font-bold leading-none tracking-tight transition-colors duration-200 ${
            isArabic
              ? "text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.2)]"
              : "text-slate-500 hover:text-[#1262af]"
          }`}
        >
          العربية
        </button>
      </div>
    </div>
  );
}