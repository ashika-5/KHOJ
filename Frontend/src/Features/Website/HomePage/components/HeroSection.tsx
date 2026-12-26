
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function HeroSection() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/browse-offers?search=${encodeURIComponent(search)}`);
    }
  };

  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-7xl px-6 py-24 md:py-32">
        <div className="mx-auto max-w-4xl text-center">

          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
            Discover more. Spend smarter.
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight text-gray-900 md:text-6xl">
            Great offers are closer
            <span className="block text-primary">
              than you think.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-600 md:text-lg">
            Find the latest deals, discounts and special offers
            from businesses across Nepal — all in one place.
          </p>

          <form
            onSubmit={handleSearch}
            className="mx-auto mt-10 flex max-w-2xl flex-col gap-3 rounded-xl border border-gray-200 bg-white p-2 sm:flex-row"
          >
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search offers, shops, restaurants..."
              className="min-w-0 flex-1 px-4 py-3 text-sm text-gray-800 outline-none placeholder:text-gray-400"
            />

            <button
              type="submit"
              className="rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Find Offers
            </button>
          </form>

          <p className="mt-5 text-sm text-gray-500">
            From everyday essentials to your favourite experiences.
          </p>

        </div>
      </div>
    </section>
  );
}

export default HeroSection;
