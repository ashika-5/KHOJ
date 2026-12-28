
function BusinessCTA() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-2xl bg-primary/10 px-8 py-14 text-center md:px-16">

          <p className="text-sm font-semibold uppercase tracking-widest text-primary/75">
            For businesses
          </p>

          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-bold text-text md:text-4xl">
            Have an offer worth sharing?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-primary/80">
            Bring your business closer to customers.
            Share your offers and help more people discover what you offer.
          </p>

          <a
            href="/register"
            className="mt-8 inline-block rounded-lg bg-primary px-8 py-3 font-semibold text-white transition hover:bg-gray-100"
          >
            Join KHOJ
          </a>

        </div>
      </div>
    </section>
  );
}

export default BusinessCTA;
