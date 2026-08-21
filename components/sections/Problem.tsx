"use client";

import {
  MapPinOff,
  Smartphone,
  CalendarX,
  Clock3,
  ArrowRight,
} from "lucide-react";

const problems = [
  {
    icon: MapPinOff,
    title: "Hard to Find Online",
    impact: "Patients choose competitors",
  },
  {
    icon: Smartphone,
    title: "Poor Mobile Experience",
    impact: "Visitors leave quickly",
  },
  {
    icon: CalendarX,
    title: "No Easy Booking",
    impact: "Fewer appointments",
  },
  {
    icon: Clock3,
    title: "Missed Opportunities",
    impact: "Leads disappear after hours",
  },
];

export default function Problem() {
  return (
    <section
      id="problem"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-white px-5 py-20 sm:px-8 lg:px-12"
    >
      {/* Soft Brand Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-100 w-175 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/5 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* Header */}
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1262af] sm:text-xs">
            The Problem
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Your Patients Are{" "}
            <span className="text-[#1262af]">Online.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            If your medical business is difficult to find, contact, or book
            online, patients may choose another provider.
          </p>
        </div>

        {/* Problem Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-3xl border border-slate-200 bg-slate-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-xl hover:shadow-blue-500/10"
              >
                {/* Icon */}
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#1262af] transition-all duration-300 group-hover:bg-[#1262af] group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>

                {/* Title */}
                <h3 className="mt-5 text-base font-bold text-slate-950 sm:text-lg">
                  {item.title}
                </h3>

                {/* Impact */}
                <p className="mt-3 text-sm font-medium text-slate-500">
                  {item.impact}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-10 flex justify-center sm:mt-12">
          <a
            href="#services"
            className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1262af] px-7 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:bg-blue-700 active:scale-95"
          >
            <span>See How We Help</span>

            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}