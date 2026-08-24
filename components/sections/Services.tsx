"use client";

import { 
  Globe, 
  Target, 
  Sparkles, 
  TrendingUp, 
  ArrowUpRight, 
  CheckCircle2,
  LucideIcon 
} from "lucide-react";

export type Language = "en" | "ar";

interface ServicesProps {
  language?: Language;
}

interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  highlights: string[];
}

const translations: Record<
  Language,
  {
    tag: string;
    headline: string;
    headlineHighlight: string;
    subtitle: string;
    learnMore: string;
    services: ServiceItem[];
  }
> = {
  en: {
    tag: "Our Services",
    headline: "Everything you need to",
    headlineHighlight: "grow online.",
    subtitle:
      "We handle your website, online presence, and patient booking so you can focus entirely on patient care.",
    learnMore: "Learn More",
    services: [
      {
        id: "01",
        title: "Medical Website",
        tagline: "Make Booking Easy",
        description:
          "A professional, fast website that helps patients find your clinic, learn about your services, and book appointments easily.",
        icon: Globe,
        highlights: [
          "Fast on phones",
          "Easy appointment booking",
          "Doctor & clinic information",
        ],
      },
      {
        id: "02",
        title: "Patient Lead Generation",
        tagline: "Get More Patients",
        description:
          "We help your clinic appear when people search for medical services and turn those searches into calls and enquiries.",
        icon: Target,
        highlights: [
          "Google visibility",
          "More patient enquiries",
          "Reach people nearby",
        ],
      },
      {
        id: "03",
        title: "Social Media",
        tagline: "Build Trust Online",
        description:
          "We create useful and professional content that keeps your clinic visible and helps patients trust your services.",
        icon: Sparkles,
        highlights: [
          "Health tips & posts",
          "Clinic & doctor content",
          "Patient reviews",
        ],
      },
      {
        id: "04",
        title: "Growth Strategy",
        tagline: "Grow Your Practice",
        description:
          "A simple digital growth plan that helps you attract more patients, improve bookings, and keep your clinic growing.",
        icon: TrendingUp,
        highlights: [
          "Appointment reminders",
          "Fewer missed bookings",
          "Monthly growth reports",
        ],
      },
    ],
  },
  ar: {
    tag: "خدماتنا",
    headline: "كل ما تحتاجه",
    headlineHighlight: "للنمو عبر الإنترنت.",
    subtitle:
      "نحن نتولى موقعك وتواجدك الرقمي وحجز المرضى لتتفرغ تماماً لرعاية مرضاك.",
    learnMore: "اعرف المزيد",
    services: [
      {
        id: "01",
        title: "موقع طبي",
        tagline: "اجعل الحجز سهلاً",
        description:
          "موقع احترافي وسريع يساعد المرضى على العثور على عيادتك، والتعرف على خدماتك، وحجز المواعيد بسهولة.",
        icon: Globe,
        highlights: [
          "سريع على الهواتف",
          "حجز مواعيد سهل",
          "معلومات الأطباء والعيادة",
        ],
      },
      {
        id: "02",
        title: "استقطاب المرضى",
        tagline: "احصل على المزيد من المرضى",
        description:
          "نساعد عيادتك على الظهور عندما يبحث الناس عن خدمات طبية وتحويل عمليات البحث هذه إلى مكالمات واستفسارات.",
        icon: Target,
        highlights: [
          "الظهور على Google",
          "المزيد من استفسارات المرضى",
          "الوصول إلى الأشخاص القريبين",
        ],
      },
      {
        id: "03",
        title: "وسائل التواصل الاجتماعي",
        tagline: "بناء الثقة عبر الإنترنت",
        description:
          "ننشئ محتوى مفيداً واحترافياً يُبقي عيادتك مرئية ويساعد المرضى على الثقة بخدماتك.",
        icon: Sparkles,
        highlights: [
          "نصائح ومنشورات صحية",
          "محتوى للعيادة والأطباء",
          "تقييمات وتجارب المرضى",
        ],
      },
      {
        id: "04",
        title: "استراتيجية النمو",
        tagline: "نمّ عيادتك",
        description:
          "خطة نمو رقمية بسيطة تساعدك على جذب المزيد من المرضى، وتحسين الحجوزات، وضمان استمرار نمو عيادتك.",
        icon: TrendingUp,
        highlights: [
          "تذكير بالمواعيد",
          "تقليل المواعيد الفائتة",
          "تقارير نمو شهرية",
        ],
      },
    ],
  },
};

export default function Services({ language = "en" }: ServicesProps) {
  const isArabic = language === "ar";
  const t = translations[language];

  return (
    <section
      id="services"
      dir={isArabic ? "rtl" : "ltr"}
      className="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-32"
    >
      {/* Background Soft Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div className="h-80 w-140 rounded-full bg-[#1262af]/5 blur-3xl transform-gpu sm:h-95 sm:w-162.5" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#1262af] sm:text-xs">
              {t.tag}
            </span>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl">
              {t.headline} <span className="text-[#1262af]">{t.headlineHighlight}</span>
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-slate-600 sm:text-sm md:text-base">
            {t.subtitle}
          </p>
        </div>

        {/* 4 Services Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:mt-16 lg:grid-cols-4">
          {t.services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#1262af]/30 hover:bg-white hover:shadow-xl hover:shadow-[#1262af]/10 sm:rounded-3xl sm:p-7"
              >
                <div>
                  {/* Icon & ID */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-100 bg-white text-[#1262af] shadow-xs transition-all duration-300 group-hover:bg-[#1262af] group-hover:text-white group-hover:shadow-md group-hover:shadow-[#1262af]/30 sm:h-12 sm:w-12 sm:rounded-2xl">
                      <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                    <span className="font-mono text-[10px] font-bold tracking-wider text-slate-400 sm:text-xs">
                      {service.id}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <div className="mt-4 sm:mt-6">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#1262af] sm:text-[11px]">
                      {service.tagline}
                    </span>
                    <h3 className="mt-0.5 text-base font-bold tracking-tight text-slate-950 sm:mt-1 sm:text-lg lg:text-xl">
                      {service.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {service.description}
                  </p>

                  {/* Key Highlights */}
                  <ul className="mt-4 space-y-1.5 border-t border-slate-200/60 pt-4 sm:mt-5 sm:space-y-2 sm:pt-5">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-[11px] font-medium text-slate-700 sm:text-xs"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#1262af]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Link */}
                <div className="mt-6 pt-2 sm:mt-8 sm:pt-4">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-900 transition-colors group-hover:text-[#1262af] sm:text-xs"
                  >
                    <span>{t.learnMore}</span>
                    <ArrowUpRight
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        isArabic
                          ? "-scale-x-100 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                          : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      }`}
                    />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}