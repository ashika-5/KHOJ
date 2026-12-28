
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
    <section className="bg-whitei">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">

        <div className="mx-auto max-w-4xl text-center">

          {/* Small Label */}
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Discover more. Spend smarter.
          </p>

          {/* Main Heading */}
          <h1 className="text-3xl font-bold leading-[1.2] tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
            Great offers are closer
            <span className="block text-primary">
              than you think.
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-600 md:text-base">
            Find the latest deals, discounts and special offers
            from businesses across Nepal — all in one place.
          </p>

          {/* Search Form */}
          <form
            onSubmit={handleSearch}
            className="mx-auto mt-8 flex max-w-xl flex-col gap-2 rounded-xl border border-gray-200 bg-white p-2 sm:flex-row"
          >
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search offers, shops, restaurants..."
              className="min-w-0 flex-1 px-4 py-2.5 text-xs text-gray-800 outline-none placeholder:text-gray-400 sm:text-sm"
            />

            <button
              type="submit"
              className="rounded-lg bg-primary px-7 py-2.5 text-xs font-semibold text-white transition hover:opacity-90 sm:text-sm"
            >
              Find Offers
            </button>
          </form>

          {/* Supporting Text */}
          <p className="mt-4 text-xs text-gray-500">
            From everyday essentials to your favourite experiences.
          </p>

        </div>
      </div>
    </section>
  );
}

export default HeroSection;
