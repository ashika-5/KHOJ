import React from "react";
import {
  ArrowRight,
  Compass,
  MapPin,
  Navigation,
  Search,
  CheckCircle2,
} from "lucide-react";

const NearbyDeals: React.FC = () => {
  return (
    <section
      id="nearby-deals"
      className="scroll-mt-20 border-b border-[#E2E8F0] bg-white"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 py-20 lg:px-10">

        {/* Heading */}
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#2563EB]">
            LOCATION-BASED DISCOVERY
          </p>

          <h2 className="text-3xl font-extrabold leading-tight text-[#0F1F3D] sm:text-4xl">
            Find great deals
            <br />
            <span className="text-[#2563EB]">near you.</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-[#475569]">
            OfferHub makes it easier to discover promotional offers based
            on your location, helping customers find relevant businesses
            and deals nearby.
          </p>
        </div>

        {/* Content */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">

          {/* Left */}
          <div className="rounded-xl border border-gray-300 bg-white p-7">

            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-blue-50">
              <MapPin className="h-6 w-6 text-[#2563EB]" />
            </div>

            <h3 className="text-xl font-bold text-[#0F1F3D]">
              Discover offers around your location
            </h3>

            <p className="mt-4 text-sm leading-6 text-[#64748B]">
              Instead of searching through businesses one by one, customers
              can use location-based discovery to find relevant offers and
              businesses nearby.
            </p>

            <div className="mt-6 space-y-4">

              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" />
                <p className="text-sm text-[#475569]">
                  Discover offers based on your location.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" />
                <p className="text-sm text-[#475569]">
                  Find businesses located nearby.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" />
                <p className="text-sm text-[#475569]">
                  Search for offers within a relevant area.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" />
                <p className="text-sm text-[#475569]">
                  Save time by finding nearby opportunities.
                </p>
              </div>

            </div>
          </div>

          {/* Right cards */}
          <div className="grid gap-4 sm:grid-cols-2">

            <div className="rounded-xl border border-gray-300 bg-[#F8FAFC] p-6">
              <Navigation className="h-6 w-6 text-[#2563EB]" />

              <h3 className="mt-4 text-base font-bold text-[#0F1F3D]">
                Nearby Businesses
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Discover businesses and offers around your current area.
              </p>
            </div>

            <div className="rounded-xl border border-gray-300 bg-[#F8FAFC] p-6">
              <Search className="h-6 w-6 text-[#ED1C24]" />

              <h3 className="mt-4 text-base font-bold text-[#0F1F3D]">
                Location Search
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Search and discover offers using location-based information.
              </p>
            </div>

            <div className="rounded-xl border border-gray-300 bg-[#F8FAFC] p-6">
              <Compass className="h-6 w-6 text-green-600" />

              <h3 className="mt-4 text-base font-bold text-[#0F1F3D]">
                Relevant Discovery
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Focus on offers that are relevant to where you are.
              </p>
            </div>

            <div className="rounded-xl border border-gray-300 bg-[#F8FAFC] p-6">
              <MapPin className="h-6 w-6 text-[#2563EB]" />

              <h3 className="mt-4 text-base font-bold text-[#0F1F3D]">
                Local Deals
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Make it easier to discover promotions from nearby businesses.
              </p>
            </div>

          </div>
        </div>

        {/* CTA */}
        <div className="mt-10">
          <a
            href="/offers"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white transition hover:opacity-90"
          >
            Discover Nearby Offers
            <ArrowRight size={17} />
          </a>
        </div>

      </div>
    </section>
  );
};

export default NearbyDeals;