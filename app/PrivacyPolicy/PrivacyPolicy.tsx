import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Privacy Policy | Future Mind Agency",
  description: "Official Privacy Policy documentation for Future Mind Agency.",
};

const sections = [
  { id: "information-we-collect", title: "Information We Collect" },
  { id: "how-we-use-information", title: "How We Use Your Information" },
  { id: "website-forms", title: "Website Forms" },
  { id: "cookies", title: "Cookies" },
  { id: "analytics-and-marketing", title: "Analytics and Marketing" },
  { id: "sharing-your-information", title: "Sharing Your Information" },
  { id: "data-security", title: "Data Security" },
  { id: "data-retention", title: "Data Retention" },
  { id: "your-rights", title: "Your Rights" },
  { id: "third-party-links", title: "Third-Party Links" },
  { id: "childrens-privacy", title: "Children's Privacy" },
  { id: "healthcare-information", title: "Healthcare Information" },
  { id: "international-users", title: "International Users" },
  { id: "changes-to-this-policy", title: "Changes to This Privacy Policy" },
  { id: "contact-us", title: "Contact Us" },
];

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 pt-28 pb-20 sm:px-8 sm:pt-36 sm:pb-24 font-sans antialiased">
        {/* Document Header */}
        <header className="border-b border-slate-300 pb-3">
          <h1 className="text-3xl font-serif font-normal tracking-tight text-slate-950 sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-1 text-xs text-slate-500 font-sans">
            From Future Mind Agency &bull; Last Updated: August 2026
          </p>
        </header>

        {/* Lead Summary */}
        <div className="mt-6 text-sm leading-relaxed text-slate-700 sm:text-base sm:leading-7">
          <p>
            <strong>Future Mind Agency</strong> (&quot;Future Mind&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) respects your privacy. This Privacy Policy explains how we collect, use, store, and protect your information when you visit our website or use our services.
          </p>
        </div>

        {/* Wikipedia-Style Table of Contents (Contents Index Box) */}
        <nav
          aria-label="Table of contents"
          className="my-8 inline-block min-w-72 max-w-full border border-slate-300 bg-slate-50/75 p-4 text-xs sm:text-sm"
        >
          <div className="font-bold tracking-wide text-slate-900 border-b border-slate-200 pb-1.5 mb-2.5 flex items-center justify-between">
            <span>Contents</span>
          </div>
          <ol className="space-y-1 text-slate-700">
            {sections.map((sec, idx) => (
              <li key={sec.id} className="flex items-baseline gap-2">
                <span className="font-mono text-[11px] font-semibold text-[#1262af]">
                  {idx + 1}
                </span>
                <a
                  href={`#${sec.id}`}
                  className="text-[#1262af] hover:underline"
                >
                  {sec.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* Article Body */}
        <article className="space-y-10 text-sm leading-relaxed text-slate-800 sm:text-base sm:leading-7">
          
          {/* Section 1 */}
          <section id="information-we-collect" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">1.</span>
              Information We Collect
            </h2>
            <p className="mt-3">
              We may collect information you provide directly to us, including:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-slate-700">
              <li>Name</li>
              <li>Email address</li>
              <li>Phone number</li>
              <li>Business name</li>
              <li>Business website</li>
              <li>Services you are interested in</li>
              <li>Project details</li>
              <li>Messages and other information you send to us</li>
            </ul>

            <p className="mt-4">
              We may also automatically collect basic information such as:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-slate-700">
              <li>IP address</li>
              <li>Browser type</li>
              <li>Device type</li>
              <li>Pages visited</li>
              <li>Website activity</li>
              <li>General location information</li>
            </ul>
          </section>

          {/* Section 2 */}
          <section id="how-we-use-information" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">2.</span>
              How We Use Your Information
            </h2>
            <p className="mt-3">We use your information to:</p>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-slate-700">
              <li>Respond to your enquiries</li>
              <li>Provide requested services</li>
              <li>Prepare proposals and quotations</li>
              <li>Communicate about projects</li>
              <li>Schedule consultations</li>
              <li>Improve our website and services</li>
              <li>Understand how visitors use our website</li>
              <li>Send service-related updates</li>
              <li>Prevent fraud, abuse, and security issues</li>
            </ul>
            <p className="mt-3 font-semibold text-slate-900">
              We do not sell your personal information.
            </p>
          </section>

          {/* Section 3 */}
          <section id="website-forms" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">3.</span>
              Website Forms
            </h2>
            <p className="mt-3">
              When you submit a contact, consultation, or project form, the information you provide may be used to contact you about your request.
            </p>
            <p className="mt-2 text-slate-700 italic">
              Please do not submit sensitive medical information through our website forms.
            </p>
          </section>

          {/* Section 4 */}
          <section id="cookies" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">4.</span>
              Cookies
            </h2>
            <p className="mt-3">
              Our website may use cookies and similar technologies to:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-slate-700">
              <li>Keep the website working properly</li>
              <li>Understand website traffic</li>
              <li>Improve user experience</li>
              <li>Measure marketing performance</li>
            </ul>
            <p className="mt-3">
              You can control cookies through your browser settings.
            </p>
          </section>

          {/* Section 5 */}
          <section id="analytics-and-marketing" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">5.</span>
              Analytics and Marketing
            </h2>
            <p className="mt-3">
              We may use third-party analytics and marketing tools to understand website traffic and improve our services.
            </p>
            <p className="mt-2 text-slate-700">
              These services may collect information such as browser type, pages visited, device information, and general website activity.
            </p>
          </section>

          {/* Section 6 */}
          <section id="sharing-your-information" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">6.</span>
              Sharing Your Information
            </h2>
            <p className="mt-3">
              We may share information with trusted service providers who help us operate our business, such as:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-slate-700">
              <li>Website hosting providers</li>
              <li>Analytics providers</li>
              <li>Email services</li>
              <li>Communication platforms</li>
              <li>Payment providers</li>
              <li>Advertising platforms</li>
            </ul>
            <p className="mt-3">
              These providers may only use information as necessary to provide their services. We may also disclose information when required by law or when necessary to protect our rights, users, or business.
            </p>
          </section>

          {/* Section 7 */}
          <section id="data-security" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">7.</span>
              Data Security
            </h2>
            <p className="mt-3">
              We take reasonable technical and organizational measures to protect your information from:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-slate-700">
              <li>Unauthorized access</li>
              <li>Loss</li>
              <li>Misuse</li>
              <li>Alteration</li>
              <li>Disclosure</li>
            </ul>
            <p className="mt-3 text-slate-700">
              However, no online system can be guaranteed to be completely secure.
            </p>
          </section>

          {/* Section 8 */}
          <section id="data-retention" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">8.</span>
              Data Retention
            </h2>
            <p className="mt-3">
              We keep personal information only for as long as reasonably necessary for the purposes described in this Privacy Policy, including providing services, maintaining business records, resolving disputes, and meeting legal obligations.
            </p>
          </section>

          {/* Section 9 */}
          <section id="your-rights" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">9.</span>
              Your Rights
            </h2>
            <p className="mt-3">
              Depending on applicable laws, you may have the right to:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-slate-700">
              <li>Ask what personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your information</li>
              <li>Withdraw consent where applicable</li>
              <li>Ask us to stop certain communications</li>
              <li>Object to certain uses of your information</li>
            </ul>
            <p className="mt-3">
              To make a request, contact us using the details provided below.
            </p>
          </section>

          {/* Section 10 */}
          <section id="third-party-links" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">10.</span>
              Third-Party Links
            </h2>
            <p className="mt-3">
              Our website may contain links to third-party websites or services. We are not responsible for the privacy practices, content, or security of those third-party websites. We recommend reviewing their privacy policies before providing personal information.
            </p>
          </section>

          {/* Section 11 */}
          <section id="childrens-privacy" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">11.</span>
              Children&apos;s Privacy
            </h2>
            <p className="mt-3">
              Our website and services are intended for businesses and general audiences. We do not knowingly collect personal information from children.
            </p>
          </section>

          {/* Section 12 */}
          <section id="healthcare-information" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">12.</span>
              Healthcare Information
            </h2>
            <p className="mt-3">
              Future Mind Agency provides digital marketing and technology services to healthcare businesses. We are not a healthcare provider and do not provide medical advice or treatment.
            </p>
            <p className="mt-2 text-slate-700">
              Clients should not submit patient medical records, diagnoses, medical histories, or other sensitive patient information through our public website unless specifically requested through an appropriate secure system.
            </p>
          </section>

          {/* Section 13 */}
          <section id="international-users" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">13.</span>
              International Users
            </h2>
            <p className="mt-3">
              Our services and technology providers may operate in different countries. As a result, your information may be processed or stored outside your country. We take reasonable steps to ensure that information is handled securely.
            </p>
          </section>

          {/* Section 14 */}
          <section id="changes-to-this-policy" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">14.</span>
              Changes to This Privacy Policy
            </h2>
            <p className="mt-3">
              We may update this Privacy Policy from time to time. When we make changes, we will update the &quot;Last Updated&quot; date at the top of this page.
            </p>
          </section>

          {/* Section 15 */}
          <section id="contact-us" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">15.</span>
              Contact Us
            </h2>
            <p className="mt-3">
              If you have questions about this Privacy Policy or how we handle your information, contact us:
            </p>

            <div className="mt-4 border-l-2 border-[#1262af] pl-4 text-sm text-slate-800 space-y-1">
              <p className="font-bold text-slate-950">Future Mind Agency</p>
              <p>
                Email:{" "}
                <a
                  href="mailto:futuremindagency@gmail.com"
                  className="text-[#1262af] hover:underline"
                >
                  futuremindagency@gmail.com
                </a>
              </p>
              <p>
                Phone:{" "}
                <a
                  href="tel:+211920000000"
                  className="text-[#1262af] hover:underline font-mono"
                >
                  +211 920 000 000
                </a>
              </p>
              <p>
                Website:{" "}
                <Link
                  href="https://futuremindagency.com"
                  className="text-[#1262af] hover:underline"
                >
                  https://futuremindagency.com
                </Link>
              </p>
            </div>
          </section>

        </article>
      </main>

      <Footer />
    </div>
  );
}