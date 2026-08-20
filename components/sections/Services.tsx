const services = [
  "Medical Website Development",
  "Lead Generation",
  "Social Media Marketing",
  "Digital Growth Strategy",
];

export default function Services() {
  return (
    <section className="px-6 py-20 sm:px-8 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase text-blue-600">
            Our Services
          </p>

          <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">
            Everything you need to grow online.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service}
              className="rounded-2xl border border-slate-200 p-6"
            >
              <h3 className="font-semibold text-slate-950">{service}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                A focused digital solution designed to help your business
                grow.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}