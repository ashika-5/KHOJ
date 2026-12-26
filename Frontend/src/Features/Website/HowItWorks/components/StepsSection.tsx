
const steps = [
  {
    number: "01",
    title: "Discover Offers",
    description:
      "Explore a wide range of offers from different businesses across one centralized platform.",
  },
  {
    number: "02",
    title: "Search Your Interests",
    description:
      "Find offers that match your needs using categories, keywords, and search options.",
  },
  {
    number: "03",
    title: "Compare Deals",
    description:
      "Review discounts, offer details, and available options before making your choice.",
  },
  {
    number: "04",
    title: "Enjoy the Benefits",
    description:
      "Choose your preferred offer and follow its instructions to enjoy the deal.",
  },
];

function StepsSection() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            Easy as 1, 2, 3, 4
          </p>

          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            Your journey with KHOJ
          </h2>

          <p className="mt-4 max-w-xl leading-7 text-gray-600">
            From discovering an offer to enjoying a deal,
            everything is designed to be simple and convenient.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-2">
          {steps.map((step) => (
            <div
              key={step.number}
              className="group border-t border-gray-200 pt-7 transition hover:border-primary"
            >
              <span className="text-5xl font-light text-primary">
                {step.number}
              </span>

              <h3 className="mt-6 text-xl font-semibold text-gray-900">
                {step.title}
              </h3>

              <p className="mt-3 max-w-md leading-7 text-gray-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StepsSection;
