"use client";

import { 
  HeartPulse, 
  CalendarCheck2, 
  Smartphone, 
  ShieldCheck, 
  ArrowRight,
  CheckCircle2
} from "lucide-react";

const reasons = [
  {
    id: "01",
    title: "100% Healthcare Dedicated",
    tagline: "Medical-Only Agency",
    description: "We don't build generic shops or restaurants. Every layout is engineered specifically for how patients choose doctors.",
    icon: HeartPulse,
    badge: "Medical Focus",
    points: ["Doctor-patient search intent", "Treatment-focused design", "Clinical credential highlights"],
  },
  {
    id: "02",
    title: "Direct Patient Appointments",
    tagline: "Results You Actually See",
    description: "No vanity metrics or empty traffic. Every button and form is built to drive instant WhatsApp messages and booked visits.",
    icon: CalendarCheck2,
    badge: "High Booking Rate",
    points: ["1-tap WhatsApp booking", "Direct phone call buttons", "Fast 20-sec intake forms"],
  },
  {
    id: "03",
    title: "Sub-Second Mobile Speed",
    tagline: "Speed Where It Matters",
    description: "Over 85% of patients find you on a smartphone. We build ultra-fast layouts that load in under 1 second.",
    icon: Smartphone,
    badge: "Instant Load",
    points: ["Sub-second load times", "Thumb-friendly layout", "Zero clunky menus"],
  },
  {
    id: "04",
    title: "Instant Clinical Trust",
    tagline: "Stand Out Locally",
    description: "Build immediate credibility with modern physician profiles, verified patient reviews, and professional presentation.",
    icon: ShieldCheck,
    badge: "Doctor Authority",
    points: ["Clear doctor degrees", "Verified patient proof", "Top Google Maps ranking"],
  },
];

export default function WhyFutureMind() {
  return (
    <section
      id="why-us"
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-white px-4 py-16 sm:px-8 lg:px-12"
    >
      {/* Background Soft Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div className="h-96 w-175 rounded-full bg-[#1262af]/5 blur-3xl transform-gpu" />
      </div>

      <div className="mx-auto my-auto flex w-full max-w-6xl flex-col justify-center">
        
        {/* Section Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1262af] sm:text-xs">
            Why Future Mind
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Digital Growth Built Around <span className="text-[#1262af]">Your Clinic.</span>
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-base">
            We bridge the gap between medical expertise and predictable patient bookings.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {reasons.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="group relative flex flex-col justify-between rounded-[2rem] border border-slate-200/80 bg-slate-50/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#1262af]/40 hover:bg-white hover:shadow-xl hover:shadow-[#1262af]/10"
              >
                <div>
                  {/* Card Header: Icon & Badge */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-100 bg-white text-[#1262af] shadow-xs transition-colors group-hover:bg-[#1262af] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>

                    <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-[#1262af]">
                      {item.badge}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <div className="mt-5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#1262af]">
                      {item.tagline}
                    </span>
                    <h3 className="mt-1 text-base font-bold text-slate-950">
                      {item.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>

                  {/* Benefit Points */}
                  <ul className="mt-4 space-y-1.5 border-t border-slate-200/60 pt-4">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-center gap-2 text-xs font-medium text-slate-700"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#1262af]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Watermark */}
                <div className="mt-6 flex items-center justify-between border-t border-slate-200/60 pt-3 text-slate-400">
                  <span className="font-mono text-[11px] font-bold tracking-widest text-[#1262af]">
                    {item.id}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">
                    Included Standard
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Centered Action Button */}
        <div className="mt-10 flex justify-center sm:mt-12">
          <a
            href="#contact"
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1262af] px-8 text-xs font-bold text-white shadow-lg shadow-[#1262af]/25 transition-all duration-200 hover:bg-blue-600 active:scale-95 sm:text-sm"
          >
            <span>Start Your Clinic Growth</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
        </div>

      </div>
    </section>
  );
}