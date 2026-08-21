import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Refund Policy | Future Mind Agency",
  description: "Official Refund Policy documentation for Future Mind Agency.",
};

const sections = [
  { id: "project-deposits", title: "Project Deposits" },
  { id: "before-work-begins", title: "Before Work Begins" },
  { id: "after-work-has-started", title: "After Work Has Started" },
  { id: "client-cancellation", title: "Client Cancellation" },
  { id: "delays-caused-by-client", title: "Delays Caused by the Client" },
  { id: "change-of-mind", title: "Change of Mind" },
  { id: "website-projects", title: "Website Projects" },
  { id: "marketing-and-advertising-services", title: "Marketing and Advertising Services" },
  { id: "third-party-costs", title: "Third-Party Costs" },
  { id: "failed-or-incomplete-delivery", title: "Failed or Incomplete Delivery" },
  { id: "refund-requests", title: "Refund Requests" },
  { id: "refund-processing", title: "Refund Processing" },
  { id: "no-guaranteed-business-results", title: "No Guaranteed Business Results" },
  { id: "disputes", title: "Disputes" },
  { id: "policy-changes", title: "Policy Changes" },
  { id: "contact-us", title: "Contact Us" },
];

export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 pt-28 pb-20 sm:px-8 sm:pt-36 sm:pb-24 font-sans antialiased">
        {/* Document Header */}
        <header className="border-b border-slate-300 pb-3">
          <h1 className="text-3xl font-serif font-normal tracking-tight text-slate-950 sm:text-4xl">
            Refund Policy
          </h1>
          <p className="mt-1 text-xs text-slate-500 font-sans">
            From Future Mind Agency &bull; Last Updated: August 2026
          </p>
        </header>

        {/* Lead Summary */}
        <div className="mt-6 text-sm leading-relaxed text-slate-700 sm:text-base sm:leading-7">
          <p>
            At <strong>Future Mind Agency</strong>, we aim to provide high-quality digital services and clear project agreements. Because our services involve time, development work, strategy, and customized digital assets, refunds are handled according to the stage and circumstances of each project.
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
          <section id="project-deposits" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">1.</span>
              Project Deposits
            </h2>
            <p className="mt-3">
              Any deposit or upfront payment made to begin a project is generally non-refundable once work has started.
            </p>
            <p className="mt-2 text-slate-700">
              This covers time spent on planning, design, development, strategy, communication, and other project preparation.
            </p>
          </section>

          {/* Section 2 */}
          <section id="before-work-begins" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">2.</span>
              Before Work Begins
            </h2>
            <p className="mt-3">
              If a client requests cancellation before any substantial work has started, Future Mind Agency may provide a refund of the amount paid, after deducting any non-refundable third-party costs already incurred. Examples may include:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-slate-700">
              <li>Domain registration</li>
              <li>Hosting</li>
              <li>Software or service subscriptions</li>
              <li>Third-party licenses</li>
              <li>Payment processing fees</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section id="after-work-has-started" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">3.</span>
              After Work Has Started
            </h2>
            <p className="mt-3">
              Once work has started, payments for completed work are generally non-refundable. This includes work such as:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-slate-700">
              <li>Website design</li>
              <li>Website development</li>
              <li>Content preparation</li>
              <li>Marketing setup</li>
              <li>Lead-generation setup</li>
              <li>SEO configuration</li>
              <li>Social media setup</li>
              <li>Strategy and planning</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section id="client-cancellation" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">4.</span>
              Client Cancellation
            </h2>
            <p className="mt-3">
              If the client decides to cancel a project after work has started, the client is responsible for payment for work already completed.
            </p>
            <p className="mt-2 text-slate-700">
              Any remaining refund will be determined based on the amount of work completed and non-refundable costs already incurred.
            </p>
          </section>

          {/* Section 5 */}
          <section id="delays-caused-by-client" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">5.</span>
              Delays Caused by the Client
            </h2>
            <p className="mt-3">
              Refunds will generally not be provided because of delays caused by the client. This includes delays caused by:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-slate-700">
              <li>Missing content</li>
              <li>Late approvals</li>
              <li>Delayed communication</li>
              <li>Late payments</li>
              <li>Failure to provide required information or access</li>
            </ul>
          </section>

          {/* Section 6 */}
          <section id="change-of-mind" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">6.</span>
              Change of Mind
            </h2>
            <p className="mt-3">
              Refunds are not guaranteed if a client simply changes their mind about the project, design, strategy, business direction, or requested features after work has begun.
            </p>
            <p className="mt-2 text-slate-700">
              We will make reasonable efforts to accommodate changes where possible. Additional work outside the original agreement may incur additional charges.
            </p>
          </section>

          {/* Section 7 */}
          <section id="website-projects" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">7.</span>
              Website Projects
            </h2>
            <p className="mt-3">
              For website projects, clients should review and approve designs and content during the development process.
            </p>
            <p className="mt-2 text-slate-700">
              Once the website has been approved and delivered, the project is considered completed and is generally not eligible for a refund.
            </p>
          </section>

          {/* Section 8 */}
          <section id="marketing-and-advertising-services" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">8.</span>
              Marketing and Advertising Services
            </h2>
            <p className="mt-3">
              Marketing, advertising, SEO, social media, and lead-generation services are generally non-refundable once the service has been started.
            </p>
            <p className="mt-2 text-slate-700">
              Advertising budgets paid to platforms such as Google or Meta are also subject to the policies of those platforms and are not controlled by Future Mind Agency.
            </p>
          </section>

          {/* Section 9 */}
          <section id="third-party-costs" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">9.</span>
              Third-Party Costs
            </h2>
            <p className="mt-3">
              Payments made to third-party providers are generally non-refundable. These may include:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-slate-700">
              <li>Domain names</li>
              <li>Hosting</li>
              <li>Advertising platforms</li>
              <li>Software subscriptions</li>
              <li>Premium plugins</li>
              <li>Third-party licenses</li>
              <li>Other external services</li>
            </ul>
          </section>

          {/* Section 10 */}
          <section id="failed-or-incomplete-delivery" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">10.</span>
              Failed or Incomplete Delivery
            </h2>
            <p className="mt-3">
              If Future Mind Agency is unable to deliver a significant portion of the agreed service due to circumstances within our control, we will work with the client to resolve the issue.
            </p>
            <p className="mt-2 text-slate-700">
              Depending on the circumstances, this may include completing the remaining work, providing an alternative solution, or offering a partial refund for the undelivered portion.
            </p>
          </section>

          {/* Section 11 */}
          <section id="refund-requests" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">11.</span>
              Refund Requests
            </h2>
            <p className="mt-3">To request a refund, contact us with:</p>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-slate-700">
              <li>Your name</li>
              <li>Business name</li>
              <li>Project details</li>
              <li>Payment information</li>
              <li>Reason for the refund request</li>
            </ul>
            <p className="mt-3 text-slate-700">
              Refund requests will be reviewed individually based on the project agreement, work completed, and applicable third-party costs.
            </p>
          </section>

          {/* Section 12 */}
          <section id="refund-processing" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">12.</span>
              Refund Processing
            </h2>
            <p className="mt-3">
              If a refund is approved, it will normally be returned using the original payment method where possible. Processing times may depend on the payment provider or financial institution.
            </p>
          </section>

          {/* Section 13 */}
          <section id="no-guaranteed-business-results" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">13.</span>
              No Guaranteed Business Results
            </h2>
            <p className="mt-3">
              Future Mind Agency provides digital growth, marketing, website, and lead-generation services. We do not guarantee a specific number of:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-slate-700">
              <li>Patients</li>
              <li>Leads</li>
              <li>Calls</li>
              <li>Bookings</li>
              <li>Sales</li>
              <li>Website visitors</li>
              <li>Advertising results</li>
            </ul>
            <p className="mt-3 text-slate-700">
              Failure to achieve a specific business result does not automatically qualify for a refund.
            </p>
          </section>

          {/* Section 14 */}
          <section id="disputes" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">14.</span>
              Disputes
            </h2>
            <p className="mt-3">
              We encourage clients to contact us first so we can understand the issue and find a reasonable solution before initiating a payment dispute or chargeback.
            </p>
            <p className="mt-2 text-slate-700">
              Unauthorized or fraudulent chargebacks may be disputed using the project agreement, payment records, and evidence of services provided.
            </p>
          </section>

          {/* Section 15 */}
          <section id="policy-changes" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">15.</span>
              Policy Changes
            </h2>
            <p className="mt-3">
              Future Mind Agency may update this Refund Policy when necessary. The latest version will always be published on this page.
            </p>
          </section>

          {/* Section 16 */}
          <section id="contact-us" className="scroll-mt-24">
            <h2 className="border-b border-slate-200 pb-1 text-lg font-serif font-semibold text-slate-950 sm:text-xl">
              <span className="font-sans font-bold text-[#1262af] mr-2 text-base sm:text-lg">16.</span>
              Contact Us
            </h2>
            <p className="mt-3">
              If you have questions about this Refund Policy, contact us:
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