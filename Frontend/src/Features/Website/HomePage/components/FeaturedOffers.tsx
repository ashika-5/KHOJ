
const offers = [
  {
    title: "Dining Special",
    business: "Sample Restaurant",
    discount: "30% OFF",
    description: "Enjoy special savings on selected meals.",
    category: "Food & Dining",
  },
  {
    title: "Fashion Finds",
    business: "Sample Fashion Store",
    discount: "40% OFF",
    description: "Refresh your wardrobe for less.",
    category: "Fashion",
  },
  {
    title: "Tech Deals",
    business: "Sample Electronics Store",
    discount: "20% OFF",
    description: "Save more on selected electronics.",
    category: "Electronics",
  },
];

function FeaturedOffers() {
  return (
    <section className="bg-secondary py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Worth a look
            </p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Offers you shouldn't miss.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-gray-600">
            Discover exciting deals from businesses and make
            every purchase a little more rewarding.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {offers.map((offer) => (
            <article
              key={offer.title}
              className="overflow-hidden rounded-xl border border-gray-200 bg-white"
            >
              <div className="flex h-44 items-center justify-center bg-primary/5">
                <span className="text-4xl font-bold text-primary">
                  {offer.discount}
                </span>
              </div>

              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {offer.category}
                </p>

                <h3 className="mt-3 text-xl font-semibold text-gray-900">
                  {offer.title}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  {offer.business}
                </p>

                <p className="mt-4 text-sm leading-6 text-gray-600">
                  {offer.description}
                </p>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default FeaturedOffers;
