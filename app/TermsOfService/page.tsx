import type { Metadata } from "next";
import TermsOfService from "./TermsOfService";

export const metadata: Metadata = {
  title: "Terms of Service | Future Mind Agency",
  description:
    "Read Future Mind Agency's Terms of Service to understand the terms and conditions for using our website and services.",
  alternates: {
    canonical: "/TermsOfService",
  },
};

export default function TermsOfServicePage() {
  return (
    <main>
      <TermsOfService />
    </main>
  );
}