"use client";

import { CheckCircle2, ArrowRight } from "lucide-react";

const pillars = [
  {
    title: "Healthcare Focused",
    description:
      "We understand the needs of clinics, doctors, hospitals, and other medical businesses.",
  },
  {
    title: "Focused on Real Growth",
    description:
      "We focus on what matters: more enquiries, more bookings, and a stronger online presence.",
  },
  {
    title: "Simple & Done for You",
    description:
      "We handle your website, online presence, and digital marketing so you can focus on your patients.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12"
    >
      {/* Soft Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-96 w-175 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1262af]/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1262af] sm:text-xs">
            About Future Mind
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Helping Medical Businesses{" "}
            <span className="text-[#1262af]">Grow Online.</span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base lg:text-lg">
            Future Mind helps clinics, doctors, hospitals, and medical
            businesses build a stronger online presence and attract more
            patients.
          </p>
        </div>

        {/* Pillars */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-y border-slate-200 py-10 md:grid-cols-3 md:gap-10">
          {pillars.map((item) => (
            <div key={item.title}>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#1262af]" />

                <h3 className="text-base font-bold text-slate-950 sm:text-lg">
                  {item.title}
                </h3>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 flex justify-center sm:mt-12">
          <a
            href="#contact"
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1262af] px-8 text-sm font-bold text-white shadow-lg shadow-[#1262af]/25 transition-all duration-300 hover:bg-blue-700 active:scale-95"
          >
            <span>Talk to Our Team</span>

            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}