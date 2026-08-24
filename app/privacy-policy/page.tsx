import type { Metadata } from "next";
import PrivacyPolicy from "./PrivacyPolicy";


export const metadata: Metadata = {
  title: "Privacy Policy | Future Mind Agency",
  description:
    "Read Future Mind Agency's Privacy Policy to understand how we collect, use, and protect your clinic and personal information.",
  keywords: [
    "privacy policy",
    "data protection",
    "healthcare marketing privacy",
    "Future Mind Agency",
    "سياسة الخصوصية",
  ],
  alternates: {
    canonical: "/privacy-policy",
    languages: {
      "en-US": "/privacy-policy",
      "ar-SA": "/privacy-policy",
    },
  },
  openGraph: {
    title: "Privacy Policy | Future Mind Agency",
    description:
      "Understand how Future Mind Agency collects, handles, and protects your information across all healthcare digital services.",
    url: "https://futuremindagency.com/privacy-policy",
    siteName: "Future Mind Agency",
    locale: "en_US",
    alternateLocale: "ar_SA",
    type: "article",
    images: [
      {
        url: "/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Future Mind Agency Privacy Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Future Mind Agency",
    description:
      "Official privacy policy and data governance practices for Future Mind Agency.",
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

const privacyPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Privacy Policy",
  description:
    "Official documentation detailing data collection, storage, and protection practices of Future Mind Agency.",
  url: "https://futuremindagency.com/privacy-policy",
  inLanguage: ["en", "ar"],
  publisher: {
    "@type": "Organization",
    name: "Future Mind Agency",
    url: "https://futuremindagency.com",
    logo: "https://futuremindagency.com/logo.png",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(privacyPageSchema) }}
      />
      <PrivacyPolicy />
    </>
  );
}