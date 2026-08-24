import type { Metadata } from "next";
import TermsOfService from "./TermsOfService";

export const metadata: Metadata = {
  title: "Terms of Service | Future Mind Agency",
  description:
    "Read Future Mind Agency's Terms of Service to understand the terms, conditions, and legal guidelines governing our healthcare digital services.",
  keywords: [
    "terms of service",
    "client agreement",
    "agency terms and conditions",
    "healthcare marketing terms",
    "Future Mind Agency",
    "شروط الخدمة",
  ],
  alternates: {
    canonical: "/terms",
    languages: {
      "en-US": "/terms",
      "ar-SA": "/terms",
    },
  },
  openGraph: {
    title: "Terms of Service | Future Mind Agency",
    description:
      "Official Terms of Service documentation for Future Mind Agency outlining client agreements, intellectual property, and service provisions.",
    url: "https://futuremindagency.com/terms",
    siteName: "Future Mind Agency",
    locale: "en_US",
    alternateLocale: "ar_SA",
    type: "article",
    images: [
      {
        url: "/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Future Mind Agency Terms of Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | Future Mind Agency",
    description:
      "Official Terms of Service and client service guidelines for Future Mind Agency.",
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

const termsPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Terms of Service",
  description:
    "Official documentation detailing client agreements, intellectual property, payments, and service terms for Future Mind Agency.",
  url: "https://futuremindagency.com/terms",
  inLanguage: ["en", "ar"],
  publisher: {
    "@type": "Organization",
    name: "Future Mind Agency",
    url: "https://futuremindagency.com",
    email: "info@futuremindagency.com",
    logo: "https://futuremindagency.com/logo.png",
  },
};

export default function TermsOfServicePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(termsPageSchema) }}
      />
      <main>
        <TermsOfService />
      </main>
    </>
  );
}