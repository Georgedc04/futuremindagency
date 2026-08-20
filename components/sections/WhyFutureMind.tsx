const reasons = [
  "Healthcare-focused approach",
  "Professional digital presence",
  "Lead-focused strategies",
  "Mobile-first experiences",
];

export default function WhyFutureMind() {
  return (
    <section className="px-6 py-20 sm:px-8 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase text-blue-600">
          Why Future Mind
        </p>

        <h2 className="mt-3 max-w-2xl text-3xl font-bold text-slate-950 sm:text-4xl">
          Digital growth built around your business.
        </h2>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {reasons.map((reason) => (
            <div
              key={reason}
              className="rounded-2xl bg-slate-50 p-6 font-medium text-slate-800"
            >
              {reason}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}