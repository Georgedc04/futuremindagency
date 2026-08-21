import type { Metadata } from "next";
import CookiePolicy from "./CookiePolicy";

export const metadata: Metadata = {
  title: "Cookie Policy | Future Mind Agency",
  description:
    "Read Future Mind Agency's Cookie Policy to understand how cookies and similar technologies are used on our website.",
  alternates: {
    canonical: "/CookiePolicy",
  },
};

export default function CookiePolicyPage() {
  return (
    <main>
      <CookiePolicy />
    </main>
  );
}