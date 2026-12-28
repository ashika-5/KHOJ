import React from "react";
import {
  MapPin,
  Network,
  ShieldCheck,
  Users,
} from "lucide-react";

const WhatMakesDifferent: React.FC = () => {
  const features = [
    {
      icon: MapPin,
      title: "Location-Based Discovery",
      description:
        "Find offers based on your location and discover nearby businesses and deals.",
      iconColor: "text-[#2563EB]",
      iconBg: "bg-blue-50",
    },
    {
      icon: ShieldCheck,
      title: "Verified Businesses",
      description:
        "Discover offers from businesses that go through our verification and approval process.",
      iconColor: "text-green-600",
      iconBg: "bg-green-50",
    },
    {
      icon: Network,
      title: "Multiple Business Offers",
      description:
        "Explore promotions, discounts, and special deals from different businesses in one place.",
      iconColor: "text-[#2563EB]",
      iconBg: "bg-blue-50",
    },
    {
      icon: Users,
      title: "Built for Local Communities",
      description:
        "OfferHub connects local customers and businesses, helping both sides discover new opportunities.",
      iconColor: "text-[#ED1C24]",
      iconBg: "bg-red-50",
    },
  ];

  return (
    <section className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-10 lg:px-10 lg:py-12">

        {/* =========================
            SECTION CONTENT
        ========================= */}

        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">

          {/* =========================
              LEFT CONTENT
          ========================= */}

          <div>

            <p className="text-[11px] font-bold uppercase tracking-wider text-secondary">
              WHAT MAKES OFFERHUB DIFFERENT?
            </p>

            <h2 className="mt-2 max-w-md text-3xl font-extrabold leading-tight text-[#0F1F3D]">
              Making local discovery
              <br />
              simple, useful, and
              <br />
              connected.
            </h2>

            <p className="mt-4 max-w-md text-xs leading-6 text-[#64748B]">
              OfferHub brings local businesses and customers together through
              a platform focused on discovery, trust, convenience, and
              connection.
            </p>

          </div>

          {/* =========================
              RIGHT FEATURE CARDS
          ========================= */}

          <div className="grid gap-4 sm:grid-cols-2">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="rounded-xl border border-[#CBD5E1] bg-white p-5"
                >

                  {/* Icon */}
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${feature.iconBg}`}
                  >
                    <Icon
                      className={`h-5 w-5 ${feature.iconColor}`}
                    />
                  </div>

                  {/* Title */}
                  <h3 className="mt-4 text-sm font-bold text-[#0F1F3D]">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 text-xs leading-5 text-[#64748B]">
                    {feature.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>
      </div>
    </section>
  );
};

export default WhatMakesDifferent;