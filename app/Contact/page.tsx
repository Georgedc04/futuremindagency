import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "./Contact";

export const metadata: Metadata = {
  title: "Contact Us | Healthcare Digital Marketing & Booking Systems",
  description:
    "Get in touch with Future Mind Agency to build custom patient booking systems, high-converting medical websites, and localized Google SEO for your practice.",
  keywords: [
    "contact healthcare marketing agency",
    "medical website agency",
    "clinic booking system setup",
    "medical lead generation",
    "Future Mind Agency",
    "تسويق عيادات",
    "تواصل مع وكالة فيوتشر مايند",
  ],
  alternates: {
    canonical: "/contact",
    languages: {
      "en-US": "/contact",
      "ar-SA": "/contact",
    },
  },
  openGraph: {
    title: "Contact Future Mind Agency | Healthcare Growth Agency",
    description:
      "Ready to attract more patients and streamline your clinic appointments? Reach out to our team today for a free 15-minute consultation.",
    url: "https://futuremindagency.com/contact",
    siteName: "Future Mind Agency",
    locale: "en_US",
    alternateLocale: "ar_SA",
    type: "website",
    images: [
      {
        url: "/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Contact Future Mind Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Future Mind Agency | Healthcare Growth Agency",
    description:
      "Schedule a consultation or message us directly on WhatsApp to scale your clinic's patient bookings.",
    images: ["/og-preview.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Future Mind Agency",
  description:
    "Get in touch with Future Mind Agency to build custom medical booking systems and attract more patients.",
  url: "https://futuremindagency.com/contact",
  mainEntity: {
    "@type": "ProfessionalService",
    name: "Future Mind Agency",
    telephone: "+211926692952",
    email: "futuremindagency@gmail.com",
    url: "https://futuremindagency.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Gudele",
      addressLocality: "Juba",
      addressRegion: "Central Equatoria",
      addressCountry: "SS",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+211926692952",
      contactType: "customer support",
      availableLanguage: ["English", "Arabic"],
    },
  },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <div className="min-h-screen bg-white text-slate-900">
        <Navbar />
        <main className="pt-20 sm:pt-24">
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}