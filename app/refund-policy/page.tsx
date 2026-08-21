import type { Metadata } from "next";
import RefundPolicy from "./RefundPolicy";

export const metadata: Metadata = {
  title: "Refund Policy | Future Mind Agency",
  description:
    "Read Future Mind Agency's Refund Policy to understand our terms and conditions regarding refunds for our services.",
  alternates: {
    canonical: "/RefundPolicy",
  },
};

export default function RefundPolicyPage() {
  return (
    <main>
      <RefundPolicy />
    </main>
  );
}