import React from "react";
import {
  BriefcaseBusiness,
  Database,
  MapPin,
  Search,
  ShieldCheck,
  Tag,
} from "lucide-react";

const WhatWeProvide: React.FC = () => {
  const features = [
    {
      icon: Search,
      title: "Offer Discovery",
      text: "Browse promotional offers from multiple businesses.",
      color: "text-[#2563EB]",
      bg: "bg-blue-50",
    },
    {
      icon: MapPin,
      title: "Nearby Offers",
      text: "Discover offers based on your location.",
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      icon: Tag,
      title: "Categories & Search",
      text: "Find relevant offers using categories and keywords.",
      color: "text-purple-600",
      bg: "bg-purple-50",
    },
    {
      icon: BriefcaseBusiness,
      title: "Business Dashboard",
      text: "Businesses can manage their profiles and promotional offers.",
      color: "text-orange-500",
      bg: "bg-orange-50",
    },
    {
      icon: ShieldCheck,
      title: "Verification & Approval",
      text: "Administrators can verify businesses and manage published content.",
      color: "text-[#2563EB]",
      bg: "bg-blue-50",
    },
    {
      icon: Database,
      title: "Token-Based Publishing",
      text: "Businesses can use publishing tokens to publish offers.",
      color: "text-[#ED1C24]",
      bg: "bg-red-50",
    },
  ];

  return (
    <section className="border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-8 lg:px-10 lg:py-10">

        <p className="text-[10px] font-bold uppercase tracking-wider text-secondary">
          WHAT WE PROVIDE TODAY
        </p>

        <h2 className="mt-2 text-2xl font-extrabold text-[#0F1F3D]">
          Everything you need to discover better offers.
        </h2>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-lg border border-[#E2E8F0] bg-white p-4"
              >

                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${feature.bg}`}
                >
                  <Icon className={`h-4 w-4 ${feature.color}`} />
                </div>

                <h3 className="mt-3 text-xs font-bold text-[#0F1F3D]">
                  {feature.title}
                </h3>

                <p className="mt-1.5 text-[10px] leading-4 text-[#64748B]">
                  {feature.text}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default WhatWeProvide;