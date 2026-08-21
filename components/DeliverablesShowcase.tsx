"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Preset 1: Patient Inquiry Data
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

// Preset 2: Live Doctor Calendar Data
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

export default function DeliverablesShowcase() {
  const [patientIndex, setPatientIndex] = useState(0);
  const [displayedValues, setDisplayedValues] = useState({
    name: "",
    contact: "",
    service: "",
  });

  const [scheduleIndex, setScheduleIndex] = useState(0);

  // Typing Effect Engine
  useEffect(() => {
    let active = true;
    let timerId: NodeJS.Timeout;
    const current = patientPresets[patientIndex];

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
          setPatientIndex((prev) => (prev + 1) % patientPresets.length);
        }, 3000);
      }
    };

    timerId = setTimeout(step, 35);

    return () => {
      active = false;
      clearTimeout(timerId);
    };
  }, [patientIndex]);

  // Calendar Switching Engine
  useEffect(() => {
    const interval = setInterval(() => {
      setScheduleIndex((prev) => (prev + 1) % schedulePresets.length);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  const activePatient = patientPresets[patientIndex];
  const activeSchedule = schedulePresets[scheduleIndex];

  return (
    <section
      id="deliverables"
      className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-white px-4 py-16 sm:px-8 lg:px-12"
    >
      {/* Background Subtle Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div className="h-96 w-[700px] rounded-full bg-[#1262af]/5 blur-3xl transform-gpu" />
      </div>

      <div className="mx-auto my-auto flex w-full max-w-6xl flex-col justify-center">
        
        {/* Section Header */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1262af] sm:text-xs">
            Complete Digital System
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            What We Will Build <span className="text-[#1262af]">For You.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-slate-600 sm:text-sm md:text-base">
            Two integrated booking channels working side-by-side to convert online traffic into confirmed consultations.
          </p>
        </div>

        {/* 2-Column Side-by-Side App Mockups in Matching Solid #1262af Blue */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-8">

          {/* =========================================
              CARD 01: Direct Patient Booking Funnel
             ========================================= */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-[#1262af] p-6 text-white shadow-xl shadow-[#1262af]/25 sm:p-8">
            
            {/* Ambient Corner Graphic */}
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />

            <div className="relative z-10">
              {/* Window Header */}
              <div className="flex items-center justify-between border-b border-white/20 pb-4">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                  </div>
                  <span className="ml-2 font-mono text-[11px] text-blue-100">booking.yourclinic.com</span>
                </div>

                <span className="flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-md">
                  <Sparkles className="h-3 w-3" /> Live Simulator
                </span>
              </div>

              {/* Title & Floating Visual */}
              <div className="mt-6 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-200">
                    System 01
                  </span>
                  <h3 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
                    Direct Patient Intake
                  </h3>
                  <p className="mt-1 text-xs text-blue-100">
                    Instant callback or WhatsApp confirmation.
                  </p>
                </div>

                <div className="relative flex h-20 w-20 shrink-0 items-center justify-center sm:h-24 sm:w-24">
                  <Image
                    src="/services/contact.png"
                    alt="Direct contact illustration"
                    width={180}
                    height={180}
                    quality={85}
                    draggable={false}
                    className="h-full w-full object-contain drop-shadow-xl"
                  />
                </div>
              </div>

              {/* Live Typing Inputs */}
              <div className="mt-5 space-y-3">
                {/* Input 1: Patient Name */}
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-blue-200">
                    Patient Full Name
                  </label>
                  <div className="relative mt-1 flex h-11 w-full items-center rounded-xl border border-white/25 bg-white/10 px-4 text-xs text-white backdrop-blur-md">
                    <span className="font-medium text-white">
                      {displayedValues.name}
                    </span>
                    {displayedValues.name.length < activePatient.name.length && (
                      <span className="ml-1 inline-block h-4 w-0.5 animate-pulse bg-white" />
                    )}
                    {displayedValues.name === "" && (
                      <span className="text-blue-200/70">e.g. Sarah Jenkins</span>
                    )}
                  </div>
                </div>

                {/* Input 2: Contact Number */}
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-blue-200">
                    Phone Number or Email
                  </label>
                  <div className="relative mt-1 flex h-11 w-full items-center rounded-xl border border-white/25 bg-white/10 px-4 text-xs text-white backdrop-blur-md">
                    <span className="font-mono text-xs text-white">
                      {displayedValues.contact}
                    </span>
                    {displayedValues.name.length === activePatient.name.length &&
                      displayedValues.contact.length < activePatient.contact.length && (
                        <span className="ml-1 inline-block h-4 w-0.5 animate-pulse bg-white" />
                      )}
                    {displayedValues.contact === "" && (
                      <span className="font-sans text-blue-200/70">+1 (555) 000-0000</span>
                    )}
                  </div>
                </div>

                {/* Input 3: Treatment Service */}
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-blue-200">
                    Requested Service
                  </label>
                  <div className="relative mt-1 flex h-11 w-full items-center rounded-xl border border-white/25 bg-white/10 px-4 text-xs text-white backdrop-blur-md">
                    <span className="font-medium text-white">
                      {displayedValues.service}
                    </span>
                    {displayedValues.contact.length === activePatient.contact.length &&
                      displayedValues.service.length < activePatient.service.length && (
                        <span className="ml-1 inline-block h-4 w-0.5 animate-pulse bg-white" />
                      )}
                    {displayedValues.service === "" && (
                      <span className="text-blue-200/70">Choose Treatment</span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="relative z-10 mt-6 pt-2">
              <a
                href="#contact"
                className="group flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-white px-5 text-xs font-bold text-[#1262af] shadow-lg shadow-black/10 transition-all hover:bg-blue-50 active:scale-98"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* =========================================
              CARD 02: Real-Time Calendar Scheduling
             ========================================= */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[2rem] bg-[#1262af] p-6 text-white shadow-xl shadow-[#1262af]/25 sm:p-8">
            
            {/* Ambient Corner Graphic */}
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />

            <div className="relative z-10">
              {/* Window Header */}
              <div className="flex items-center justify-between border-b border-white/20 pb-4">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
                  </div>
                  <span className="ml-2 font-mono text-[11px] text-blue-100">schedule.yourclinic.com</span>
                </div>

                <span className="flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-md">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" /> Live Schedule
                </span>
              </div>

              {/* Title & Floating Visual */}
              <div className="mt-6 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-200">
                    System 02
                  </span>
                  <h3 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
                    Live Doctor Calendar
                  </h3>
                  <p className="mt-1 text-xs text-blue-100">
                    Patients pick their doctor and lock in a time 24/7.
                  </p>
                </div>

                <div className="relative flex h-20 w-20 shrink-0 items-center justify-center sm:h-24 sm:w-24">
                  <Image
                    src="/services/appointment.png"
                    alt="Calendar scheduling illustration"
                    width={180}
                    height={180}
                    quality={85}
                    draggable={false}
                    className="h-full w-full object-contain drop-shadow-xl"
                  />
                </div>
              </div>

              {/* Doctor Details Bar */}
              <div className="mt-5 rounded-2xl border border-white/25 bg-white/10 p-3 backdrop-blur-md">
                <div className="h-10">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSchedule.doctor}
                      initial={{ opacity: 0, y: 3 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -3 }}
                      transition={{ duration: 0.2 }}
                    >
                      <h4 className="text-sm font-bold text-white">
                        {activeSchedule.doctor}
                      </h4>
                      <p className="mt-0.5 text-xs text-blue-100">
                        {activeSchedule.specialty} • <span className="font-semibold text-white">{activeSchedule.mode}</span>
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Calendar Days Ribbon */}
              <div className="mt-3.5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-200">
                  Select Date
                </span>
                <div className="mt-1.5 grid grid-cols-6 gap-2">
                  {weekDays.map((item, idx) => {
                    const isSelected = idx === activeSchedule.dayIndex;
                    return (
                      <div
                        key={item.day}
                        className={`relative flex flex-col items-center justify-center rounded-xl py-2 transition-all duration-300 ${
                          isSelected
                            ? "bg-white text-[#1262af] shadow-md font-bold"
                            : "bg-white/10 text-blue-100"
                        }`}
                      >
                        <span className="text-[10px] font-medium">{item.label}</span>
                        <span className="text-xs font-bold sm:text-sm">{item.day}</span>
                        {isSelected && (
                          <motion.div
                            layoutId="activeDayCombinedIndicator"
                            transition={{ type: "spring", stiffness: 450, damping: 35 }}
                            className="absolute -bottom-1 h-1 w-4 rounded-full bg-[#1262af]"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Available Time Slots */}
              <div className="mt-3.5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-200">
                  Available Slots
                </span>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {activeSchedule.timeSlots.map((slot) => {
                    const isChosen = slot === activeSchedule.selectedSlot;
                    return (
                      <div
                        key={slot}
                        className={`flex items-center justify-center rounded-xl border py-2 text-xs font-semibold transition-all duration-300 ${
                          isChosen
                            ? "border-white bg-white text-[#1262af] shadow-sm font-bold"
                            : "border-white/20 bg-white/10 text-blue-100"
                        }`}
                      >
                        <span>{slot}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="relative z-10 mt-6 pt-2">
              <a
                href="#contact"
                className="group flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-white px-5 text-xs font-bold text-[#1262af] shadow-lg shadow-black/10 transition-all hover:bg-blue-50 active:scale-98"
              >
                <span>Confirm Live Appointment</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}