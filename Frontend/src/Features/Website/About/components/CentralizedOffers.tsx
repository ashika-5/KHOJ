import React from "react";
import {
  ArrowRight,
  Building2,
  Search,
  Tag,
  Layers,
  CheckCircle2,
} from "lucide-react";

const CentralizedOffers: React.FC = () => {
  return (
    <section
      id="centralized-offers"
      className="scroll-mt-20 border-b border-[#E2E8F0] bg-white"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 py-20 lg:px-10">

        {/* Section heading */}
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#ED1C24]">
            CENTRALIZED OFFER DISCOVERY
          </p>

          <h2 className="text-3xl font-extrabold leading-tight text-[#0F1F3D] sm:text-4xl">
            All your local offers,
            <br />
            <span className="text-[#ED1C24]">in one place.</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-[#475569]">
            OfferHub brings promotions from different businesses together
            so customers do not have to search across multiple platforms
            to find the right deal.
          </p>
        </div>

        {/* Main content */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">

          {/* Left explanation */}
          <div className="rounded-xl border border-gray-300 bg-white p-7">

            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-red-50">
              <Layers className="h-6 w-6 text-[#ED1C24]" />
            </div>

            <h3 className="text-xl font-bold text-[#0F1F3D]">
              One platform for multiple businesses
            </h3>

            <p className="mt-4 text-sm leading-6 text-[#64748B]">
              Instead of checking individual business pages, social media
              accounts, or different promotional platforms, customers can
              explore offers from multiple local businesses through OfferHub.
            </p>

            <div className="mt-6 space-y-4">

              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#ED1C24]" />
                <p className="text-sm text-[#475569]">
                  Discover offers from multiple businesses.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#ED1C24]" />
                <p className="text-sm text-[#475569]">
                  Search offers by category and keywords.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#ED1C24]" />
                <p className="text-sm text-[#475569]">
                  Compare different promotional offers easily.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#ED1C24]" />
                <p className="text-sm text-[#475569]">
                  Save time when looking for local deals.
                </p>
              </div>

            </div>
          </div>

          {/* Right feature cards */}
          <div className="grid gap-4 sm:grid-cols-2">

            <div className="rounded-xl border border-gray-300 bg-[#F8FAFC] p-6">
              <Search className="h-6 w-6 text-[#2563EB]" />

              <h3 className="mt-4 text-base font-bold text-[#0F1F3D]">
                Easy Discovery
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Find promotional offers without visiting multiple platforms.
              </p>
            </div>

            <div className="rounded-xl border border-gray-300 bg-[#F8FAFC] p-6">
              <Tag className="h-6 w-6 text-[#ED1C24]" />

              <h3 className="mt-4 text-base font-bold text-[#0F1F3D]">
                Multiple Offers
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Explore discounts, special deals, and other promotions.
              </p>
            </div>

            <div className="rounded-xl border border-gray-300 bg-[#F8FAFC] p-6">
              <Building2 className="h-6 w-6 text-green-600" />

              <h3 className="mt-4 text-base font-bold text-[#0F1F3D]">
                Local Businesses
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Discover promotions from businesses around your community.
              </p>
            </div>

            <div className="rounded-xl border border-gray-300 bg-[#F8FAFC] p-6">
              <CheckCircle2 className="h-6 w-6 text-[#2563EB]" />

              <h3 className="mt-4 text-base font-bold text-[#0F1F3D]">
                Simple Experience
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Browse and understand offers through a simple interface.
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
            Explore Offers
            <ArrowRight size={17} />
          </a>
        </div>

      </div>
    </section>
  );
};

export default CentralizedOffers;