
const benefits = [
  {
    number: "01",
    title: "Everything in One Place",
    description:
      "Discover offers from different businesses without visiting multiple platforms.",
  },
  {
    number: "02",
    title: "Save Time",
    description:
      "Spend less time searching for discounts and more time enjoying them.",
  },
  {
    number: "03",
    title: "Discover More",
    description:
      "Explore offers across different categories and find opportunities you might otherwise miss.",
  },
];

function CustomerBenefits() {
  return (
    <section className="bg-secondary px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            Why Choose KHOJ
          </p>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-gray-900 md:text-5xl">
            A smarter way to discover offers.
          </h2>

          <p className="mt-6 max-w-md leading-8 text-gray-600">
            KHOJ makes offer discovery more convenient by
            connecting customers with available deals in one place.
          </p>
        </div>

        <div className="space-y-8">
          {benefits.map((benefit) => (
            <div
              key={benefit.number}
              className="flex gap-6 border-b border-gray-200 pb-7"
            >
              <span className="text-lg font-semibold text-primary">
                {benefit.number}
              </span>

              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {benefit.title}
                </h3>

                <p className="mt-2 leading-7 text-gray-600">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CustomerBenefits;
