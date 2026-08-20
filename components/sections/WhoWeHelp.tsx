const businesses = [
  "Hospitals",
  "Clinics",
  "Dental Practices",
  "Diagnostic Centers",
  "Pharmacies",
  "Medical Practices",
];

export default function WhoWeHelp() {
  return (
    <section className="bg-blue-600 px-6 py-20 text-white sm:px-8 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase text-blue-100">
          Who We Help
        </p>

        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
          Built for healthcare businesses.
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {businesses.map((business) => (
            <div
              key={business}
              className="rounded-xl border border-white/20 p-4 text-center text-sm"
            >
              {business}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}