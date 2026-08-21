"use client";

import { useState, useRef, useEffect } from "react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  ChevronDown, 
  Check, 
  Send,
  CheckCircle2 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const services = [
  "New Medical Website",
  "Patient Booking System",
  "Google Maps & Local Search",
  "Complete Practice Growth",
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    service: services[0],
    message: "",
  });

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", contact: "", service: services[0], message: "" });
    }, 3500);
  };

  return (
    <section id="contact" className="relative bg-slate-50/50 px-4 py-16 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto max-w-6xl">
        
        {/* Header */}
        <div className="mb-12 text-center sm:mb-16">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Get In Touch
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-xs leading-relaxed text-slate-600 sm:text-sm md:text-base">
            Have a question or ready to scale your clinic&apos;s appointments? Send us a message and we will get back to you today.
          </p>
        </div>

        {/* Floating White Card */}
        <div className="relative mx-auto flex flex-col overflow-hidden rounded-[2rem] bg-white p-4 shadow-xl shadow-slate-200/60 sm:p-6 lg:flex-row lg:p-8">
          
          {/* Left Side: Solid Brand Info Card */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-[1.5rem] bg-[#1262af] p-6 text-white sm:p-10 lg:w-5/12">
            
            {/* Ambient Corner Sphere Graphic */}
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute bottom-4 right-4 h-32 w-32 rounded-full bg-gradient-to-tr from-white/20 to-transparent blur-sm" />

            <div className="relative z-10">
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                Contact Information
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-blue-100 sm:text-sm">
                We respond within 15 minutes to help map out your practice&apos;s digital system.
              </p>

              {/* Contact Details List */}
              <div className="mt-8 space-y-5 sm:mt-12 sm:space-y-6">
                
                {/* Phone */}
                <a
                  href="tel:+211920000000"
                  className="group flex items-start gap-3.5 text-xs text-blue-50 transition-colors hover:text-white sm:text-sm"
                >
                  <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 transition-colors group-hover:bg-white/20">
                    <Phone className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <span className="block font-mono font-medium">+211 920 000 000</span>
                    <span className="block font-mono text-[11px] text-blue-200">+211 910 000 000</span>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:support@futuremind.com"
                  className="group flex items-center gap-3.5 text-xs text-blue-50 transition-colors hover:text-white sm:text-sm"
                >
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10 transition-colors group-hover:bg-white/20">
                    <Mail className="h-3.5 w-3.5" />
                  </div>
                  <span className="font-medium">support@futuremind.com</span>
                </a>

                {/* Location */}
                <div className="flex items-center gap-3.5 text-xs text-blue-50 sm:text-sm">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <MapPin className="h-3.5 w-3.5" />
                  </div>
                  <span className="font-medium">Healthcare Digital Hub, Global</span>
                </div>

              </div>
            </div>

            {/* Quick Proof Note */}
            <div className="relative z-10 mt-8 border-t border-white/15 pt-4 text-[11px] text-blue-100 sm:mt-12">
              ⚡ Mon – Sat / Direct Doctor & Clinic Support
            </div>

          </div>

          {/* Right Side: Clean Underline Form */}
          <div className="flex flex-1 flex-col justify-center px-4 py-8 sm:px-8 sm:py-10 lg:w-7/12">
            <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
              
              {/* Row 1: Name & Contact */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
                
                {/* Name */}
                <div className="relative">
                  <label className="text-xs font-semibold text-slate-500">
                    Your Name / Clinic
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Dr. Sarah Jenkins"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="mt-1 w-full border-b border-slate-200 bg-transparent py-2 text-sm font-medium text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-[#1262af]"
                  />
                </div>

                {/* Email / Phone */}
                <div className="relative">
                  <label className="text-xs font-semibold text-slate-500">
                    Phone or Email
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="doctor@clinic.com"
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    className="mt-1 w-full border-b border-slate-200 bg-transparent py-2 text-sm font-medium text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-[#1262af]"
                  />
                </div>

              </div>

              {/* Row 2: Custom Sleek Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <label className="text-xs font-semibold text-slate-500">
                  Select Service
                </label>
                
                <button
                  type="button"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="mt-1 flex w-full items-center justify-between border-b border-slate-200 bg-transparent py-2 text-left text-sm font-medium text-slate-900 outline-none transition-colors hover:border-slate-300 focus:border-[#1262af]"
                >
                  <span>{formData.service}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-slate-400 transition-transform duration-200 ${
                      isDropdownOpen ? "rotate-180 text-[#1262af]" : ""
                    }`}
                  />
                </button>

                {/* Dropdown Menu Popup */}
                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-slate-100 bg-white p-1.5 shadow-xl"
                    >
                      {services.map((svc) => {
                        const isSelected = formData.service === svc;
                        return (
                          <button
                            key={svc}
                            type="button"
                            onClick={() => {
                              setFormData({ ...formData, service: svc });
                              setIsDropdownOpen(false);
                            }}
                            className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                              isSelected
                                ? "bg-blue-50 text-[#1262af]"
                                : "text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            <span>{svc}</span>
                            {isSelected && <Check className="h-4 w-4 text-[#1262af]" />}
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Row 3: Message */}
              <div className="relative">
                <label className="text-xs font-semibold text-slate-500">
                  Message
                </label>
                <textarea
                  rows={2}
                  placeholder="Write your clinic details or questions here..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="mt-1 w-full border-b border-slate-200 bg-transparent py-2 text-sm font-medium text-slate-900 placeholder-slate-400 outline-none transition-colors focus:border-[#1262af]"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#1262af] px-8 text-xs font-bold text-white shadow-md shadow-[#1262af]/25 transition-all duration-200 hover:bg-blue-600 active:scale-95 sm:text-sm"
                >
                  {isSubmitted ? (
                    <span className="flex items-center gap-2 text-white">
                      <CheckCircle2 className="h-4 w-4" /> Message Sent!
                    </span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}