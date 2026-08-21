import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Cookie Policy | Future Mind Agency",
  description: "Official Cookie Policy documentation for Future Mind Agency.",
};

const sections = [
  { id: "what-are-cookies", title: "What Are Cookies?" },
  { id: "how-we-use-cookies", title: "How We Use Cookies" },
  { id: "types-of-cookies", title: "Types of Cookies We May Use" },
  { id: "third-party-services", title: "Third-Party Services" },
  { id: "managing-cookies", title: "Managing Cookies" },
  { id: "changes-to-this-policy", title: "Changes to This Policy" },
  { id: "contact-us", title: "Contact Us" },
];

export default function CookiePolicy() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 pt-28 pb-20 sm:px-8 sm:pt-36 sm:pb-24 font-sans antialiased">
        {/* Document Header */}
        <header className="border-b border-slate-300 pb-3">
          <h1 className="text-3xl font-serif font-normal tracking-tight text-slate-950 sm:text-4xl">
            Cookie Policy
          </h1>
          <p className="mt-1 text-xs text-slate-500 font-sans">
            From Future Mind Agency &bull; Last Updated: August 2026
          </p>
        </header>

        {/* Lead Summary */}
        <div className="mt-6 text-sm leading-relaxed text-slate-700 sm:text-base sm:leading-7">
          <p>
            This Cookie Policy explains how <strong>Future Mind Agency</strong> (&quot;Future Mind,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) uses cookies and similar technologies on our website.
          </p>
        </div>

        {/* Wikipedia-Style Table of Contents */}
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
          <section id="what-are-cookies" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">1.</span>
              What Are Cookies?
            </h2>
            <p className="mt-3">
              Cookies are small text files stored on your device when you visit a website.
            </p>
            <p className="mt-2 text-slate-700">
              They help websites remember information, understand how visitors use the website, and improve the overall experience.
            </p>
          </section>

          {/* Section 2 */}
          <section id="how-we-use-cookies" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">2.</span>
              How We Use Cookies
            </h2>
            <p className="mt-3">Future Mind Agency may use cookies to:</p>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-slate-700">
              <li>Keep our website working properly</li>
              <li>Remember basic preferences</li>
              <li>Understand how visitors use our website</li>
              <li>Improve website performance</li>
              <li>Measure marketing and advertising performance</li>
              <li>Understand which pages are most useful to visitors</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section id="types-of-cookies" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">3.</span>
              Types of Cookies We May Use
            </h2>
            
            <div className="mt-4 space-y-4">
              <div>
                <h3 className="font-semibold text-slate-950">Essential Cookies</h3>
                <p className="mt-1 text-slate-700">
                  These cookies are necessary for certain website functions and cannot always be disabled. They may help with security, navigation, and basic website functionality.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-950">Analytics Cookies</h3>
                <p className="mt-1 text-slate-700">
                  These cookies help us understand how visitors use our website, such as which pages they visit and how long they stay. We may use services such as Google Analytics for this purpose.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-950">Marketing Cookies</h3>
                <p className="mt-1 text-slate-700">
                  If we use advertising or marketing tools such as Google Ads or Meta Pixel, these technologies may use cookies to measure campaigns and help us reach relevant audiences. These tools may collect information about your interactions with our website.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4 */}
          <section id="third-party-services" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">4.</span>
              Third-Party Services
            </h2>
            <p className="mt-3">
              Our website may use third-party services that place or access cookies on your device. These services may include:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-slate-700">
              <li>Google Analytics</li>
              <li>Google Ads</li>
              <li>Meta</li>
              <li>Vercel</li>
              <li>Other analytics, advertising, hosting, or website services</li>
            </ul>
            <p className="mt-3 text-slate-700">
              Each third-party service may have its own privacy and cookie policies.
            </p>
          </section>

          {/* Section 5 */}
          <section id="managing-cookies" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">5.</span>
              Managing Cookies
            </h2>
            <p className="mt-3">
              You can control or delete cookies through your browser settings. Most browsers allow you to:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-slate-700">
              <li>Block cookies</li>
              <li>Delete existing cookies</li>
              <li>Receive a warning before cookies are stored</li>
              <li>Allow cookies only from certain websites</li>
            </ul>
            <p className="mt-3 text-slate-700">
              Disabling some cookies may affect certain website features.
            </p>
          </section>

          {/* Section 6 */}
          <section id="changes-to-this-policy" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">6.</span>
              Changes to This Policy
            </h2>
            <p className="mt-3">
              We may update this Cookie Policy when our website, services, or technology changes. Any updates will be published on this page with a new &quot;Last Updated&quot; date.
            </p>
          </section>

          {/* Section 7 */}
          <section id="contact-us" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">7.</span>
              Contact Us
            </h2>
            <p className="mt-3">
              If you have questions about this Cookie Policy, contact us:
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
                Phone/WhatsApp:{" "}
                <a
                  href="https://wa.me/211920000000"
                  target="_blank"
                  rel="noopener noreferrer"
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
                  futuremindagency.com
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