"use client";

import { Globe, Target, Sparkles, TrendingUp } from "lucide-react";

const trustItems = [
  {
    label: "Medical Websites",
    detail: "Fast & Phone-Friendly",
    icon: Globe,
  },
  {
    label: "Patient Inquiries",
    detail: "Daily Confirmed Calls",
    icon: Target,
  },
  {
    label: "Social Media & Video",
    detail: "Build Clinical Trust",
    icon: Sparkles,
  },
  {
    label: "Practice Growth",
    detail: "Full Weekly Calendars",
    icon: TrendingUp,
  },
];

export default function TrustBar() {
  return (
    <section className="relative border-y border-slate-200/80 bg-slate-50/50 px-4 py-6 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {trustItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="group flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1262af]/40 hover:shadow-md sm:p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1262af] transition-colors duration-300 group-hover:bg-[#1262af] group-hover:text-white sm:h-11 sm:w-11">
                  <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-slate-950 sm:text-sm">
                    {item.label}
                  </p>
                  <p className="truncate text-[11px] font-medium text-slate-500 sm:text-xs">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}