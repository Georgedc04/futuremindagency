import type { Metadata } from "next";
import ContactUs from "./Contact";

export const metadata: Metadata = {
  title: "Contact Future Mind Agency",
  description:
    "Get in touch with Future Mind Agency to build a better online presence, attract more patients, and grow your medical business.",
  keywords: [
    "contact healthcare marketing agency",
    "medical website agency",
    "medical lead generation",
    "Future Mind Agency",
  ],
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <ContactUs />;
}