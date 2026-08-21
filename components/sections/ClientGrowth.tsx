"use client";

import Image from "next/image";

export default function ClientGrowth() {
  return (
    <section
      id="growth"
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-white px-3 py-10 sm:px-8 sm:py-16 lg:px-12"
    >
      {/* Subtle Ambient Glow - GPU Accelerated */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div className="h-80 w-140 rounded-full bg-[#1262af]/5 blur-3xl transform-gpu sm:h-95 sm:w-162.5" />
      </div>

      <div className="mx-auto my-auto flex w-full max-w-7xl flex-col justify-center">
        {/* Section Header */}
        <div className="mx-auto mb-6 max-w-3xl text-center sm:mb-12 lg:mb-16">
          <span className="text-[8.5px] font-bold uppercase tracking-[0.25em] text-[#1262af] sm:text-xs">
            Patient Acquisition Architecture
          </span>

          <h2 className="mt-1 text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl">
            From one patient to <span className="text-[#1262af]">many.</span>
          </h2>

          <p className="mt-2 text-xs font-normal leading-relaxed text-slate-600 sm:mt-4 sm:text-base lg:text-lg">
            We build high-trust digital funnels that capture local search demand,
            position your clinical authority, and systematically convert inquiries into booked consultations.
          </p>
        </div>

        {/* Transformation Architecture Flow */}
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-6 sm:gap-10 md:flex-row md:items-center md:gap-6 lg:gap-14">
          
          {/* Stage 01: Status Quo */}
          <div className="flex w-full max-w-xs flex-col items-center text-center">
            <span className="font-mono text-[8px] font-bold uppercase tracking-wider text-slate-400 sm:text-[11px]">
              01 / Current Baseline
            </span>

            <div className="relative mt-2 flex h-44 w-full items-center justify-center sm:h-56 lg:h-64 xl:h-72">
              <Image
                src="/one.png"
                alt="Single patient inquiry"
                width={320}
                height={320}
                priority
                sizes="(max-width: 640px) 40vw, (max-width: 1024px) 35vw, 320px"
                quality={75}
                draggable={false}
                style={{ width: "auto", height: "auto" }}
                className="pointer-events-none max-h-full max-w-full select-none object-contain drop-shadow-sm transition-transform duration-500 hover:scale-105"
              />
            </div>

            <h3 className="mt-3 text-sm font-bold tracking-tight text-slate-950 sm:text-xl lg:text-2xl">
              Where you are now
            </h3>

            <p className="mt-1 text-[10px] leading-relaxed text-slate-500 sm:text-sm">
              Few prospective patients discover your practice online, leaving your schedule with unpredictable gaps.
            </p>
          </div>

          {/* Center Connector Indicator */}
          <div className="relative flex shrink-0 flex-col items-center justify-center py-1 md:py-0">
            {/* Desktop Horizontal Curved Swoop */}
            <div className="hidden md:flex md:flex-col md:items-center">
              <span className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#1262af]">
                The System
              </span>
              <svg
                width="140"
                height="50"
                viewBox="0 0 160 60"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="overflow-visible text-[#1262af] lg:h-15 lg:w-40"
              >
                <path
                  d="M 10 45 C 50 5, 110 5, 148 35"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="6 5"
                />
                <path
                  d="M 136 36 L 148 35 L 146 23"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Mobile Vertical Curved Indicator */}
            <div className="flex flex-col items-center md:hidden">
              <span className="mb-1 font-mono text-[8px] font-bold uppercase tracking-[0.2em] text-[#1262af]">
                The System
              </span>
              <svg
                width="40"
                height="55"
                viewBox="0 0 60 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-[#1262af]"
              >
                <path
                  d="M 30 10 C 15 35, 45 45, 30 70"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="5 4"
                />
                <path
                  d="M 22 62 L 30 70 L 38 62"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Stage 02: Scaled Practice */}
          <div className="flex w-full max-w-xs flex-col items-center text-center">
            <span className="font-mono text-[8px] font-bold uppercase tracking-wider text-[#1262af] sm:text-[11px]">
              02 / Scaled Practice
            </span>

            <div className="relative mt-2 flex h-44 w-full items-center justify-center sm:h-56 lg:h-64 xl:h-72">
              <Image
                src="/many.png"
                alt="Many qualified patient bookings"
                width={400}
                height={320}
                priority
                sizes="(max-width: 640px) 45vw, (max-width: 1024px) 40vw, 400px"
                quality={75}
                draggable={false}
                style={{ width: "auto", height: "auto" }}
                className="pointer-events-none max-h-full max-w-full select-none object-contain drop-shadow-md transition-transform duration-500 hover:scale-105"
              />
            </div>

            <h3 className="mt-3 text-sm font-bold tracking-tight text-slate-950 sm:text-xl lg:text-2xl">
              Where we take you
            </h3>

            <p className="mt-1 text-[10px] leading-relaxed text-slate-500 sm:text-sm">
              A predictable stream of qualified, high-intent patients booking consultations directly through your digital channels.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}