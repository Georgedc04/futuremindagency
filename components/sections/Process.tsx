const steps = [
  ["01", "Discover"],
  ["02", "Build"],
  ["03", "Launch"],
  ["04", "Grow"],
];

export default function Process() {
  return (
    <section className="bg-slate-950 px-6 py-20 text-white sm:px-8 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase text-blue-400">
          Our Process
        </p>

        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
          Simple. Focused. Effective.
        </h2>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([number, title]) => (
            <div key={number}>
              <span className="text-sm text-blue-400">{number}</span>
              <h3 className="mt-3 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-slate-400">
                We work with you through every stage.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}