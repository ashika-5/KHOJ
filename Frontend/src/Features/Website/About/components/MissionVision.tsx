
function MissionVision() {
  return (
    <section className="bg-secondary px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            What Drives Us
          </p>

          <h2 className="mt-5 text-3xl font-bold text-gray-900 md:text-4xl">
            Built around better discoveries.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl bg-primary p-9 text-white md:p-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-white/70">
              Our Mission
            </p>

            <h3 className="mt-6 text-3xl font-bold leading-snug">
              Make discovering offers easier and more accessible.
            </h3>

            <p className="mt-6 leading-8 text-white/85">
              To provide a centralized platform where customers
              can conveniently discover offers from different
              businesses in one place.
            </p>
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-9 md:p-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Our Vision
            </p>

            <h3 className="mt-6 text-3xl font-bold leading-snug text-gray-900">
              A connected space for customers and businesses.
            </h3>

            <p className="mt-6 leading-8 text-gray-600">
              To create a convenient digital environment that
              connects people with valuable offers and helps
              businesses reach more customers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MissionVision;
