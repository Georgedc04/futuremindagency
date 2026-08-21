import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import FloatingActionButton from "@/components/FloatingActionButton";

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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Future Mind Agency | Healthcare Digital Growth",
    template: "%s | Future Mind Agency",
  },

  description:
    "Future Mind helps medical businesses grow online through modern websites, patient lead generation, social media marketing, and digital growth strategies.",

  keywords: [
    "medical website development",
    "healthcare digital marketing",
    "medical lead generation",
    "clinic website",
    "healthcare marketing",
    "patient lead generation",
    "Future Mind Agency",
  ],

  authors: [{ name: "Future Mind Agency" }],
  creator: "Future Mind Agency",

  alternates: {
    canonical: siteUrl,
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Future Mind Agency",
    title: "Future Mind Agency | Healthcare Digital Growth",
    description:
      "Helping medical businesses grow online with websites, marketing, and patient lead generation.",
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
      "Helping medical businesses grow online with websites, marketing, and patient lead generation.",
    images: [ogImage],
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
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
      <body className="min-h-full flex flex-col font-sans antialiased">
        {children}
        <FloatingActionButton />
      </body>
    </html>
  );
}