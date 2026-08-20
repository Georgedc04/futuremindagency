"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Globe,
  Users,
  Share2,
  Search,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Healthcare Websites",
    description:
      "We build modern websites that make your medical business look professional and make it easy for patients to contact you.",
    icon: Globe,
    image: "/services/website.png",
    points: [
      "Modern design",
      "Mobile friendly",
      "Easy appointment booking",
    ],
  },
  {
    number: "02",
    title: "Patient Lead Generation",
    description:
      "We help people who need your services discover your business and turn their interest into enquiries.",
    icon: Users,
    image: "/services/leads.png",
    points: [
      "Targeted campaigns",
      "Lead capture",
      "More enquiries",
    ],
  },
  {
    number: "03",
    title: "Social Media",
    description:
      "We create professional social media content that keeps your healthcare business visible and trusted.",
    icon: Share2,
    image: "/services/social-media.png",
    points: [
      "Content creation",
      "Page management",
      "Audience growth",
    ],
  },
  {
    number: "04",
    title: "Search & Google Visibility",
    description:
      "We help your business appear when people search online for healthcare services you provide.",
    icon: Search,
    image: "/services/seo.png",
    points: [
      "Google visibility",
      "Search optimization",
      "Local discovery",
    ],
  },
  {
    number: "05",
    title: "Branding & Digital Presence",
    description:
      "We create a consistent professional image that makes your healthcare business easier to recognize and trust.",
    icon: Sparkles,
    image: "/services/branding.png",
    points: [
      "Brand identity",
      "Visual design",
      "Professional presence",
    ],
  },
];

export default function WhatWeBuild() {
  return (
    <section
      id="services"
      className="bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">

        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            What We Can Build For You
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Everything you need to
            <span className="text-blue-600"> grow online.</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
            From your website to your online marketing, we build the digital
            tools that help your healthcare business grow.
          </p>
        </div>

        {/* Services */}
        <div className="mt-20 space-y-24 sm:space-y-32">
          {services.map((service, index) => {
            const Icon = service.icon;
            const reversed = index % 2 !== 0;

            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6 }}
                className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${
                  reversed ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* Text */}
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-blue-600">
                      {service.number}
                    </span>

                    <div className="h-px w-10 bg-blue-200" />
                  </div>

                  <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                    {service.title}
                  </h3>

                  <p className="mt-4 max-w-lg text-base leading-7 text-slate-600">
                    {service.description}
                  </p>

                  <div className="mt-7 space-y-3">
                    {service.points.map((point) => (
                      <div
                        key={point}
                        className="flex items-center gap-3 text-sm font-medium text-slate-700"
                      >
                        <span className="h-2 w-2 rounded-full bg-blue-600" />
                        {point}
                      </div>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-600"
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>

                {/* UI Image */}
                <div className="relative">
                  <div className="absolute -inset-4 rounded-3xl bg-blue-500/10 blur-2xl" />

                  <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-3 shadow-xl shadow-slate-200/60">
                    <Image
                      src={service.image}
                      alt={service.title}
                      width={900}
                      height={650}
                      className="h-auto w-full rounded-2xl object-cover"
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}