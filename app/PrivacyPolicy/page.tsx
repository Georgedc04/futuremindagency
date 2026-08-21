import type { Metadata } from "next";
import PrivacyPolicy from "./PrivacyPolicy";

export const metadata: Metadata = {
  title: "Privacy Policy | Future Mind Agency",
  description:
    "Read Future Mind Agency's Privacy Policy to understand how we collect, use, and protect information.",
  alternates: {
    canonical: "/PrivacyPolicy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <main>
      <PrivacyPolicy />
    </main>
  );
}