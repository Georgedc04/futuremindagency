import type { Metadata } from "next";
import RefundPolicy from "./RefundPolicy";

export const metadata: Metadata = {
  title: "Refund Policy | Future Mind Agency",
  description:
    "Read Future Mind Agency's Refund Policy to understand our terms, project deposits, and conditions regarding refunds for healthcare digital services.",
  keywords: [
    "refund policy",
    "cancellation terms",
    "digital agency refunds",
    "Future Mind Agency",
    "سياسة الاسترداد",
  ],
  alternates: {
    canonical: "/refund-policy",
    languages: {
      "en-US": "/refund-policy",
      "ar-SA": "/refund-policy",
    },
  },
  openGraph: {
    title: "Refund Policy | Future Mind Agency",
    description:
      "Official Refund Policy documentation for Future Mind Agency detailing project deposits, cancellation conditions, and payment terms.",
    url: "https://futuremindagency.com/refund-policy",
    siteName: "Future Mind Agency",
    locale: "en_US",
    alternateLocale: "ar_SA",
    type: "article",
    images: [
      {
        url: "/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Future Mind Agency Refund Policy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Refund Policy | Future Mind Agency",
    description:
      "Official refund and cancellation policy for Future Mind Agency healthcare digital services.",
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

const refundPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Refund Policy",
  description:
    "Official documentation detailing refund terms, deposits, and cancellation conditions of Future Mind Agency.",
  url: "https://futuremindagency.com/refund-policy",
  inLanguage: ["en", "ar"],
  publisher: {
    "@type": "Organization",
    name: "Future Mind Agency",
    url: "https://futuremindagency.com",
    email: "info@futuremindagency.com",
    logo: "https://futuremindagency.com/logo.png",
  },
};

export default function RefundPolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(refundPageSchema) }}
      />
      <main>
        <RefundPolicy />
      </main>
    </>
  );
}