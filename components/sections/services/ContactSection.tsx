"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const patientPresets = [
  {
    name: "Sarah Jenkins",
    contact: "+1 (555) 382-9014",
    service: "Dental Implants",
  },
  {
    name: "Michael Torres",
    contact: "m.torres@mail.com",
    service: "Cardiology Screening",
  },
  {
    name: "Elena Rostova",
    contact: "+1 (555) 719-2044",
    service: "Joint Assessment",
  },
];

export default function ContactSection() {
  const [presetIndex, setPresetIndex] = useState(0);
  const [displayedValues, setDisplayedValues] = useState({
    name: "",
    contact: "",
    service: "",
  });

  useEffect(() => {
    let active = true;
    let timerId: NodeJS.Timeout;
    const current = patientPresets[presetIndex];

    let nameLen = 0;
    let contactLen = 0;
    let serviceLen = 0;

    const step = () => {
      if (!active) return;

      if (nameLen < current.name.length) {
        nameLen++;
        setDisplayedValues((prev) => ({
          ...prev,
          name: current.name.slice(0, nameLen),
        }));
        timerId = setTimeout(step, 35);
      } else if (contactLen < current.contact.length) {
        contactLen++;
        setDisplayedValues((prev) => ({
          ...prev,
          contact: current.contact.slice(0, contactLen),
        }));
        timerId = setTimeout(step, 35);
      } else if (serviceLen < current.service.length) {
        serviceLen++;
        setDisplayedValues((prev) => ({
          ...prev,
          service: current.service.slice(0, serviceLen),
        }));
        timerId = setTimeout(step, 35);
      } else {
        timerId = setTimeout(() => {
          if (!active) return;
          setDisplayedValues({ name: "", contact: "", service: "" });
          setPresetIndex((prev) => (prev + 1) % patientPresets.length);
        }, 3000);
      }
    };

    timerId = setTimeout(step, 35);

    return () => {
      active = false;
      clearTimeout(timerId);
    };
  }, [presetIndex]);

  const activePreset = patientPresets[presetIndex];

  return (
    <section
      id="deliverables"
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-white px-3 py-8 sm:px-8 sm:py-10 lg:px-12"
    >
      {/* Background Soft Glow - GPU Accelerated */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div className="h-80 w-140 rounded-full bg-[#1262af]/5 blur-3xl transform-gpu sm:h-95 sm:w-162.5" />
      </div>

      <div className="mx-auto my-auto flex w-full max-w-7xl flex-col justify-center">
        {/* Section Header */}
        <div className="mx-auto mb-4 max-w-2xl text-center sm:mb-10 lg:mb-12">
          <span className="text-[8.5px] font-bold uppercase tracking-[0.2em] text-[#1262af] sm:text-xs">
            Complete Digital System
          </span>
          <h2 className="mt-1 text-base font-extrabold tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl">
            What We Will Build <span className="text-[#1262af]">For You.</span>
          </h2>
        </div>

        {/* 2-Column Split Content */}
        <div className="grid grid-cols-2 items-center gap-2.5 sm:gap-10 lg:gap-16">
          {/* Left Column: Optimized Visual Image */}
          <div className="relative flex items-center justify-center">
            <div className="pointer-events-none absolute -inset-4 rounded-full bg-[#1262af]/10 blur-xl transform-gpu sm:-inset-8 sm:blur-2xl" />
            <Image
              src="/services/contact.png"
              alt="Healthcare patient booking interface"
              width={750}
              height={600}
              priority
              sizes="(max-width: 640px) 45vw, (max-width: 1024px) 40vw, 550px"
              quality={80}
              draggable={false}
              className="pointer-events-none relative z-10 h-auto max-h-[60vh] w-full select-none object-contain drop-shadow-md"
            />
          </div>

          {/* Right Column: Clean Dark Blue Contact UI */}
          <div className="relative overflow-hidden rounded-xl bg-[#040816] p-2.5 text-white shadow-2xl shadow-blue-950/30 sm:rounded-3xl sm:p-8 lg:p-10">
            {/* Subtle Ambient Flare */}
            <div className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-[#1262af]/25 blur-xl transform-gpu sm:h-56 sm:w-56" />

            {/* Sub-Heading */}
            <div className="relative z-10">
              <span className="text-[7.5px] font-bold uppercase tracking-wider text-[#1262af] sm:text-xs">
                Direct Booking Funnel
              </span>
              <h3 className="mt-0.5 truncate text-[10px] font-bold leading-tight text-white sm:mt-2 sm:text-2xl lg:text-3xl">
                Make it easy for patients to{" "}
                <span className="text-[#1262af]">reach you.</span>
              </h3>
            </div>

            {/* Minimal Form with Live Typing */}
            <div className="relative z-10 mt-2 space-y-1.5 sm:mt-6 sm:space-y-3.5">
              {/* Input 1: Name */}
              <div>
                <div className="relative flex h-6.5 w-full items-center rounded-md border border-white/10 bg-white/4 px-2 text-[8px] text-white backdrop-blur-md sm:h-11 sm:rounded-xl sm:px-4 sm:text-sm">
                  <span className="font-medium text-slate-100">
                    {displayedValues.name}
                  </span>
                  {displayedValues.name.length < activePreset.name.length && (
                    <span className="ml-0.5 inline-block h-2.5 w-0.5 animate-pulse bg-[#1262af] sm:h-4" />
                  )}
                  {displayedValues.name === "" && (
                    <span className="text-slate-500">Patient Name</span>
                  )}
                </div>
              </div>

              {/* Input 2: Contact */}
              <div>
                <div className="relative flex h-6.5 w-full items-center rounded-md border border-white/10 bg-white/4 px-2 text-[8px] text-white backdrop-blur-md sm:h-11 sm:rounded-xl sm:px-4 sm:text-sm">
                  <span className="font-mono text-[8px] text-slate-100 sm:text-sm">
                    {displayedValues.contact}
                  </span>
                  {displayedValues.name.length === activePreset.name.length &&
                    displayedValues.contact.length < activePreset.contact.length && (
                      <span className="ml-0.5 inline-block h-2.5 w-0.5 animate-pulse bg-[#1262af] sm:h-4" />
                    )}
                  {displayedValues.contact === "" && (
                    <span className="font-sans text-slate-500">Phone or Email</span>
                  )}
                </div>
              </div>

              {/* Input 3: Service */}
              <div>
                <div className="relative flex h-6.5 w-full items-center rounded-md border border-white/10 bg-white/4 px-2 text-[8px] text-white backdrop-blur-md sm:h-11 sm:rounded-xl sm:px-4 sm:text-sm">
                  <span className="font-medium text-slate-100">
                    {displayedValues.service}
                  </span>
                  {displayedValues.contact.length === activePreset.contact.length &&
                    displayedValues.service.length < activePreset.service.length && (
                      <span className="ml-0.5 inline-block h-2.5 w-0.5 animate-pulse bg-[#1262af] sm:h-4" />
                    )}
                  {displayedValues.service === "" && (
                    <span className="text-slate-500">Service</span>
                  )}
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-1 sm:pt-2">
                <a
                  href="#contact"
                  className="group flex h-6.5 w-full items-center justify-center gap-1 rounded-md bg-[#1262af] px-2 text-[8px] font-bold text-white shadow-md shadow-[#1262af]/25 transition-all duration-200 hover:bg-blue-600 active:scale-95 sm:h-11 sm:rounded-xl sm:px-5 sm:text-xs"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="h-2.5 w-2.5 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-3.5 sm:w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}