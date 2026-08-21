"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const weekDays = [
  { day: 14, label: "Mon" },
  { day: 15, label: "Tue" },
  { day: 16, label: "Wed" },
  { day: 17, label: "Thu" },
  { day: 18, label: "Fri" },
  { day: 19, label: "Sat" },
];

const schedulePresets = [
  {
    dayIndex: 0, // Mon 14
    doctor: "Dr. Alexander Ross",
    specialty: "Cardiology",
    timeSlots: ["09:30 AM", "02:00 PM", "04:30 PM"],
    selectedSlot: "04:30 PM",
    mode: "Live Video Consultation",
  },
  {
    dayIndex: 2, // Wed 16
    doctor: "Dr. Emily Vance",
    specialty: "Pediatrics",
    timeSlots: ["10:15 AM", "01:30 PM", "05:00 PM"],
    selectedSlot: "10:15 AM",
    mode: "In-Clinic Visit",
  },
  {
    dayIndex: 4, // Fri 18
    doctor: "Dr. Marcus Chen",
    specialty: "Dermatology",
    timeSlots: ["11:00 AM", "02:45 PM", "04:15 PM"],
    selectedSlot: "02:45 PM",
    mode: "Priority Telehealth Call",
  },
];

export default function LiveAppointmentSection() {
  const [presetIndex, setPresetIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPresetIndex((prev) => (prev + 1) % schedulePresets.length);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  const current = schedulePresets[presetIndex];

  return (
    <section
      id="live-appointments"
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
            Instant Clinic Scheduling
          </span>
          <h2 className="mt-1 text-base font-extrabold tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl">
            Book Live Appointments <span className="text-[#1262af]">With Your Doctor.</span>
          </h2>
        </div>

        {/* 2-Column Split Content */}
        <div className="grid grid-cols-2 items-center gap-2.5 sm:gap-10 lg:gap-16">
          {/* Left Column: Dark Blue Interactive Calendar Console */}
          <div className="relative overflow-hidden rounded-xl bg-[#040816] p-2.5 text-white shadow-2xl shadow-blue-950/30 sm:rounded-3xl sm:p-8 lg:p-10">
            {/* Ambient Corner Glow */}
            <div className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-[#1262af]/25 blur-xl transform-gpu sm:h-56 sm:w-56" />

            {/* Doctor Info & Status */}
            <div className="relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-[7.5px] font-bold uppercase tracking-wider text-[#1262af] sm:text-xs">
                  Real-Time Calendar
                </span>
                <span className="flex items-center gap-1 text-[7.5px] font-semibold text-emerald-400 sm:text-xs">
                  <span className="h-1 w-1 animate-pulse rounded-full bg-emerald-400 sm:h-1.5 sm:w-1.5" />
                  Available Now
                </span>
              </div>

              {/* Dynamic Doctor Name Switch */}
              <div className="mt-0.5 h-7 sm:mt-1 sm:h-12">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.doctor}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    transition={{ duration: 0.2 }}
                  >
                    <h3 className="truncate text-[10px] font-bold leading-tight text-white sm:text-lg lg:text-xl">
                      {current.doctor}
                    </h3>
                    <p className="truncate text-[7.5px] text-slate-400 sm:text-xs">
                      {current.specialty} • {current.mode}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Dynamic Days Calendar Ribbon */}
            <div className="relative z-10 mt-1.5 sm:mt-4">
              <span className="text-[7px] font-semibold uppercase tracking-wider text-slate-400 sm:text-[10px]">
                Select Date
              </span>

              <div className="mt-1 grid grid-cols-6 gap-0.5 sm:gap-2">
                {weekDays.map((item, idx) => {
                  const isSelected = idx === current.dayIndex;

                  return (
                    <div
                      key={item.day}
                      className={`relative flex flex-col items-center justify-center rounded-md py-0.5 transition-all duration-300 sm:rounded-xl sm:py-2 ${
                        isSelected
                          ? "bg-[#1262af] text-white shadow-md shadow-[#1262af]/40"
                          : "bg-white/4 text-slate-400"
                      }`}
                    >
                      <span className="text-[7px] font-medium sm:text-[11px]">
                        {item.label}
                      </span>
                      <span className="text-[8.5px] font-bold sm:text-sm">
                        {item.day}
                      </span>

                      {isSelected && (
                        <motion.div
                          layoutId="activeDayIndicator"
                          transition={{ type: "spring", stiffness: 450, damping: 35 }}
                          className="absolute -bottom-0.5 h-0.5 w-2 rounded-full bg-white sm:h-1 sm:w-5"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Time Slots Ribbon */}
            <div className="relative z-10 mt-2 sm:mt-5">
              <span className="text-[7px] font-semibold uppercase tracking-wider text-slate-400 sm:text-[10px]">
                Available Time Slots
              </span>

              <div className="mt-1 grid grid-cols-3 gap-1 sm:gap-2">
                {current.timeSlots.map((slot) => {
                  const isChosen = slot === current.selectedSlot;

                  return (
                    <div
                      key={slot}
                      className={`flex items-center justify-center rounded-md border py-1 text-[7.5px] font-semibold transition-all duration-300 sm:rounded-xl sm:py-2.5 sm:text-xs ${
                        isChosen
                          ? "border-[#1262af] bg-[#1262af]/25 text-white shadow-sm"
                          : "border-white/10 bg-white/3 text-slate-400"
                      }`}
                    >
                      <span>{slot}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CTA Button */}
            <div className="relative z-10 pt-2 sm:pt-6">
              <a
                href="#book-appointment"
                className="group flex h-6.5 w-full items-center justify-center gap-1 rounded-md bg-[#1262af] px-2 text-[8px] font-bold text-white shadow-md shadow-[#1262af]/25 transition-all duration-200 hover:bg-blue-600 active:scale-95 sm:h-11 sm:rounded-xl sm:px-5 sm:text-xs"
              >
                <span>Confirm Live Appointment</span>
                <ArrowRight className="h-2.5 w-2.5 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-3.5 sm:w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Optimized Visual Booking System Mockup */}
          <div className="relative flex items-center justify-center">
            <div className="pointer-events-none absolute -inset-4 rounded-full bg-[#1262af]/10 blur-xl transform-gpu sm:-inset-8 sm:blur-2xl" />
            <Image
              src="/services/appointment.png"
              alt="Live doctor appointment calendar UI"
              width={750}
              height={600}
              priority
              sizes="(max-width: 640px) 45vw, (max-width: 1024px) 40vw, 550px"
              quality={80}
              draggable={false}
              className="pointer-events-none relative z-10 h-auto max-h-[60vh] w-full select-none object-contain drop-shadow-md"
            />
          </div>
        </div>
      </div>
    </section>
  );
}