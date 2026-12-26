
function BusinessSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">

        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Discover local businesses
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
            Your favourite places.
            <span className="block text-primary">
              Better offers.
            </span>
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            From neighbourhood cafes to popular retail stores,
            explore businesses around you and discover the
            offers they have to share.
          </p>

          <a
            href="/browse-offers"
            className="mt-8 inline-block rounded-lg bg-primary px-7 py-3 font-semibold text-white transition hover:opacity-90"
          >
            Explore Offers
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex min-h-48 items-end rounded-xl bg-[#F8E8E9] p-6">
            <p className="text-lg font-semibold text-primary">
              Local discoveries.
            </p>
          </div>

          <div className="mt-10 flex min-h-48 items-end rounded-xl bg-[#F4F0E8] p-6">
            <p className="text-lg font-semibold text-gray-800">
              Everyday savings.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default BusinessSection;
