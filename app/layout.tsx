import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import FloatingActionButton from "@/components/FloatingActionButton";
import { LanguageProvider } from "@/components/LanguageProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://futuremindagency.vercel.app";
const ogImage =
  "https://res.cloudinary.com/jaxttczm/image/upload/v1787346891/opengraph.png";

export const viewport: Viewport = {
  themeColor: "#1262af",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Future Mind Agency | Healthcare Digital Growth & Clinic Booking Systems",
    template: "%s | Future Mind Agency",
  },

  description:
    "Future Mind helps clinics, doctors, and hospitals scale appointments through modern medical websites, 24/7 patient booking engines, and Google Maps local SEO.",

  keywords: [
    "medical website development",
    "healthcare digital marketing",
    "medical lead generation",
    "clinic booking system",
    "doctor website design",
    "healthcare SEO",
    "patient appointment scheduling",
    "Future Mind Agency",
    "تسويق طبي",
    "تصميم مواقع طبية",
    "نظام حجز عيادات",
  ],

  authors: [{ name: "Future Mind Agency", url: siteUrl }],
  creator: "Future Mind Agency",
  publisher: "Future Mind Agency",

  alternates: {
    canonical: siteUrl,
    languages: {
      "en-US": siteUrl,
      "ar-SA": siteUrl,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "ar_SA",
    url: siteUrl,
    siteName: "Future Mind Agency",
    title: "Future Mind Agency | Healthcare Digital Growth & Clinic Booking Systems",
    description:
      "Helping medical businesses grow online with high-converting websites, automated booking engines, and predictable patient acquisition.",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Future Mind Agency - Healthcare Digital Growth",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Future Mind Agency | Healthcare Digital Growth",
    description:
      "Helping medical businesses grow online with high-converting websites, automated booking engines, and predictable patient acquisition.",
    images: [ogImage],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Future Mind Agency",
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  image: ogImage,
  description:
    "Specialized digital marketing, web development, and 24/7 booking systems for clinics, hospitals, and private practices.",
  telephone: "+211926692952",
  email: "info@futuremindagency.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Gudele",
    addressLocality: "Juba",
    addressRegion: "Central Equatoria",
    addressCountry: "SS",
  },
  sameAs: [
    "https://wa.me/211926692952",
    "https://www.instagram.com/futuremindagency",
    "https://www.facebook.com/share/18KXz27Wds/?mibextid=wwXIfr",
    "https://x.com",
  ],
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans antialiased">
        <LanguageProvider>
          {children}
          <FloatingActionButton />
        </LanguageProvider>
      </body>
    </html>
  );
}