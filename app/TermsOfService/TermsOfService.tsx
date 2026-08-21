import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Terms of Service | Future Mind Agency",
  description: "Official Terms of Service documentation for Future Mind Agency.",
};

const sections = [
  { id: "our-services", title: "Our Services" },
  { id: "client-information", title: "Client Information" },
  { id: "projects-and-pricing", title: "Projects and Pricing" },
  { id: "payments", title: "Payments" },
  { id: "project-timeline", title: "Project Timeline" },
  { id: "client-approval", title: "Client Approval" },
  { id: "website-services", title: "Website Services" },
  { id: "marketing-and-results", title: "Marketing and Results" },
  { id: "healthcare-information", title: "Healthcare Information" },
  { id: "third-party-services", title: "Third-Party Services" },
  { id: "intellectual-property", title: "Intellectual Property" },
  { id: "client-content", title: "Client Content" },
  { id: "website-maintenance", title: "Website Maintenance" },
  { id: "cancellation", title: "Cancellation" },
  { id: "confidentiality", title: "Confidentiality" },
  { id: "limitation-of-liability", title: "Limitation of Liability" },
  { id: "service-availability", title: "Service Availability" },
  { id: "changes-to-these-terms", title: "Changes to These Terms" },
  { id: "contact-us", title: "Contact Us" },
];

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 pt-28 pb-20 sm:px-8 sm:pt-36 sm:pb-24 font-sans antialiased">
        {/* Document Header */}
        <header className="border-b border-slate-300 pb-3">
          <h1 className="text-3xl font-serif font-normal tracking-tight text-slate-950 sm:text-4xl">
            Terms of Service
          </h1>
          <p className="mt-1 text-xs text-slate-500 font-sans">
            From Future Mind Agency &bull; Last Updated: August 2026
          </p>
        </header>

        {/* Lead Summary */}
        <div className="mt-6 text-sm leading-relaxed text-slate-700 sm:text-base sm:leading-7">
          <p>
            Welcome to <strong>Future Mind Agency</strong>. These Terms of Service (&quot;Terms&quot;) govern your use of our website and services. By using our website or engaging our services, you agree to these Terms.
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
          <section id="our-services" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">1.</span>
              Our Services
            </h2>
            <p className="mt-3">
              Future Mind Agency provides digital services for medical businesses, including:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-slate-700">
              <li>Website design and development</li>
              <li>Lead generation</li>
              <li>Digital marketing</li>
              <li>Social media marketing</li>
              <li>Search engine optimization</li>
              <li>Digital growth strategy</li>
              <li>Online booking and contact solutions</li>
            </ul>
            <p className="mt-3">
              The specific services provided to each client will be agreed upon before work begins.
            </p>
          </section>

          {/* Section 2 */}
          <section id="client-information" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">2.</span>
              Client Information
            </h2>
            <p className="mt-3">
              Clients agree to provide accurate and complete information needed to deliver the requested services. This may include:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-slate-700">
              <li>Business information</li>
              <li>Logo and branding</li>
              <li>Images and videos</li>
              <li>Service information</li>
              <li>Contact details</li>
              <li>Website content</li>
              <li>Other materials required for the project</li>
            </ul>
            <p className="mt-3 text-slate-700">
              Clients are responsible for ensuring that the information and materials they provide are accurate and legally permitted for use.
            </p>
          </section>

          {/* Section 3 */}
          <section id="projects-and-pricing" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">3.</span>
              Projects and Pricing
            </h2>
            <p className="mt-3">
              Project prices, services, deliverables, payment schedules, and timelines will be agreed upon before the project begins. Any work requested outside the agreed project scope may require an additional fee.
            </p>
          </section>

          {/* Section 4 */}
          <section id="payments" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">4.</span>
              Payments
            </h2>
            <p className="mt-3">
              Payments must be made according to the agreed payment terms. Future Mind Agency may pause or delay work if an agreed payment is not received on time. Work that has already been completed may remain payable even if a client decides to stop the project.
            </p>
          </section>

          {/* Section 5 */}
          <section id="project-timeline" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">5.</span>
              Project Timeline
            </h2>
            <p className="mt-3">
              We will make reasonable efforts to complete projects within the agreed timeframe. Delays caused by missing information, delayed approvals, late payments, technical issues, or circumstances outside our control may affect the delivery date.
            </p>
          </section>

          {/* Section 6 */}
          <section id="client-approval" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">6.</span>
              Client Approval
            </h2>
            <p className="mt-3">
              Clients are responsible for reviewing and approving project materials before publication. Once a client approves content, design, or functionality, changes requested afterward may be treated as additional work.
            </p>
          </section>

          {/* Section 7 */}
          <section id="website-services" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">7.</span>
              Website Services
            </h2>
            <p className="mt-3">
              Future Mind Agency may provide website hosting, domain registration, maintenance, or related services when included in the project agreement. Domain names and third-party services remain subject to the rules and policies of the relevant providers.
            </p>
          </section>

          {/* Section 8 */}
          <section id="marketing-and-results" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">8.</span>
              Marketing and Results
            </h2>
            <p className="mt-3">
              We aim to improve a client&apos;s online presence and generate more business opportunities. However, we do not guarantee specific results such as:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-slate-700">
              <li>A specific number of patients</li>
              <li>A specific number of leads</li>
              <li>A specific number of bookings</li>
              <li>A specific position on Google</li>
              <li>A specific amount of revenue</li>
              <li>A specific return on advertising spend</li>
            </ul>
            <p className="mt-3 text-slate-700">
              Marketing results can be affected by competition, market conditions, advertising platforms, budgets, customer behavior, and other factors outside our control.
            </p>
          </section>

          {/* Section 9 */}
          <section id="healthcare-information" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">9.</span>
              Healthcare Information
            </h2>
            <p className="mt-3">
              Future Mind Agency provides digital and marketing services and is not a healthcare provider.
            </p>
            <p className="mt-2 text-slate-700">
              Clients should not submit patient medical records, diagnoses, medical histories, or other sensitive patient information through public website forms, email, or standard communication channels unless an appropriate secure system has been specifically provided.
            </p>
            <p className="mt-2 text-slate-700">
              Clients remain responsible for complying with applicable healthcare, privacy, advertising, and data-protection requirements relating to their business.
            </p>
          </section>

          {/* Section 10 */}
          <section id="third-party-services" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">10.</span>
              Third-Party Services
            </h2>
            <p className="mt-3">
              Projects may use third-party services such as:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-slate-700">
              <li>Hosting providers</li>
              <li>Domain providers</li>
              <li>Google services</li>
              <li>Social media platforms</li>
              <li>Advertising platforms</li>
              <li>Analytics services</li>
              <li>Payment providers</li>
              <li>Communication platforms</li>
            </ul>
            <p className="mt-3 text-slate-700">
              Third-party services are governed by their own terms and policies. Future Mind Agency is not responsible for changes, interruptions, limitations, or failures caused by third-party providers.
            </p>
          </section>

          {/* Section 11 */}
          <section id="intellectual-property" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">11.</span>
              Intellectual Property
            </h2>
            <p className="mt-3">
              Unless otherwise agreed, materials specifically created for a client become available to the client after full payment. Third-party materials, including software, plugins, fonts, stock images, APIs, templates, and other licensed resources, remain subject to their respective licenses and ownership rights.
            </p>
            <p className="mt-2 text-slate-700">
              Future Mind Agency retains ownership of its pre-existing tools, processes, systems, templates, and reusable components.
            </p>
          </section>

          {/* Section 12 */}
          <section id="client-content" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">12.</span>
              Client Content
            </h2>
            <p className="mt-3">
              Clients retain responsibility for content, images, trademarks, logos, documents, and other materials they provide. Clients confirm that they have the necessary rights or permissions to allow Future Mind Agency to use those materials for the project.
            </p>
          </section>

          {/* Section 13 */}
          <section id="website-maintenance" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">13.</span>
              Website Maintenance
            </h2>
            <p className="mt-3">
              Unless maintenance is included in the agreed service, ongoing updates, changes, security work, content updates, and technical support may be charged separately.
            </p>
          </section>

          {/* Section 14 */}
          <section id="cancellation" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">14.</span>
              Cancellation
            </h2>
            <p className="mt-3">
              Either party may request to end a project. If a project is cancelled, the client may remain responsible for payment for work already completed, approved, or committed to by Future Mind Agency. Any refund will be handled according to the specific agreement between Future Mind Agency and the client.
            </p>
          </section>

          {/* Section 15 */}
          <section id="confidentiality" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">15.</span>
              Confidentiality
            </h2>
            <p className="mt-3">
              We will make reasonable efforts to keep confidential business information provided by clients private and will not intentionally disclose it to unauthorized parties except where necessary to provide services, comply with legal requirements, or protect our rights.
            </p>
          </section>

          {/* Section 16 */}
          <section id="limitation-of-liability" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">16.</span>
              Limitation of Liability
            </h2>
            <p className="mt-3">
              Future Mind Agency will make reasonable efforts to provide reliable and professional services. However, we are not responsible for indirect losses, lost profits, lost business opportunities, loss of data, or business interruption resulting from the use of our services or third-party platforms.
            </p>
          </section>

          {/* Section 17 */}
          <section id="service-availability" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">17.</span>
              Service Availability
            </h2>
            <p className="mt-3">
              We do not guarantee that our website or services will always be available without interruption. Temporary interruptions may occur because of maintenance, hosting problems, technical failures, security issues, or circumstances outside our control.
            </p>
          </section>

          {/* Section 18 */}
          <section id="changes-to-these-terms" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">18.</span>
              Changes to These Terms
            </h2>
            <p className="mt-3">
              Future Mind Agency may update these Terms from time to time. When changes are made, the updated version will be published on this page and the &quot;Last Updated&quot; date will be changed accordingly.
            </p>
          </section>

          {/* Section 19 */}
          <section id="contact-us" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">19.</span>
              Contact Us
            </h2>
            <p className="mt-3">
              If you have questions about these Terms of Service, you can contact us:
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