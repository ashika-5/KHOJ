import React from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ShieldCheck,
  Users,
} from "lucide-react";

const VerifiedBusinesses: React.FC = () => {
  return (
    <section
      id="verified-businesses"
      className="scroll-mt-20 border-b border-[#E2E8F0] bg-[#F8FAFC]"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 py-20 lg:px-10">

        {/* Heading */}
        <div className="max-w-2xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-green-600">
            VERIFIED BUSINESSES
          </p>

          <h2 className="text-3xl font-extrabold leading-tight text-[#0F1F3D] sm:text-4xl">
            Discover offers from
            <br />
            <span className="text-green-600">
              businesses you can trust.
            </span>
          </h2>

          <p className="mt-5 text-base leading-7 text-[#475569]">
            OfferHub helps customers discover promotional offers from
            businesses that have gone through a verification process,
            creating a more trustworthy marketplace for local deals.
          </p>
        </div>

        {/* Content */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">

          {/* Verification process */}
          <div className="rounded-xl border border-gray-300 bg-white p-7">

            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-green-50">
              <ShieldCheck className="h-6 w-6 text-green-600" />
            </div>

            <h3 className="text-xl font-bold text-[#0F1F3D]">
              Why business verification matters
            </h3>

            <p className="mt-4 text-sm leading-6 text-[#64748B]">
              Customers need confidence when discovering promotional offers.
              Business verification helps create a more reliable platform
              where customers can discover offers with greater trust.
            </p>

            <div className="mt-6 space-y-4">

              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                <p className="text-sm text-[#475569]">
                  Businesses go through a verification process.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                <p className="text-sm text-[#475569]">
                  Customers can identify verified businesses.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                <p className="text-sm text-[#475569]">
                  Businesses can build credibility with customers.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-600" />
                <p className="text-sm text-[#475569]">
                  Customers get a clearer and safer discovery experience.
                </p>
              </div>

            </div>
          </div>

          {/* Benefits */}
          <div className="grid gap-4 sm:grid-cols-2">

            <div className="rounded-xl border border-gray-300 bg-white p-6">
              <ShieldCheck className="h-6 w-6 text-green-600" />

              <h3 className="mt-4 text-base font-bold text-[#0F1F3D]">
                Verified Profiles
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Identify businesses that have completed the platform's
                verification process.
              </p>
            </div>

            <div className="rounded-xl border border-gray-300 bg-white p-6">
              <Building2 className="h-6 w-6 text-[#2563EB]" />

              <h3 className="mt-4 text-base font-bold text-[#0F1F3D]">
                Business Presence
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Businesses can showcase their offers and information in one
                place.
              </p>
            </div>

            <div className="rounded-xl border border-gray-300 bg-white p-6">
              <Users className="h-6 w-6 text-[#ED1C24]" />

              <h3 className="mt-4 text-base font-bold text-[#0F1F3D]">
                Customer Trust
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Help customers feel more confident when exploring local
                businesses and offers.
              </p>
            </div>

            <div className="rounded-xl border border-gray-300 bg-white p-6">
              <CheckCircle2 className="h-6 w-6 text-green-600" />

              <h3 className="mt-4 text-base font-bold text-[#0F1F3D]">
                Reliable Discovery
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                Create a more dependable environment for discovering local
                promotions.
              </p>
            </div>

          </div>
        </div>

        {/* CTA */}
        <div className="mt-10">
          <a
            href="/businesses"
            className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-bold text-[#0F1F3D] transition hover:border-green-600 hover:text-green-600"
          >
            Browse Businesses
            <ArrowRight size={17} />
          </a>
        </div>

      </div>
    </section>
  );
};

export default VerifiedBusinesses;