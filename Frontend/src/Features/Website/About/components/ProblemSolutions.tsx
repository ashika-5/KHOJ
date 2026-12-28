import React from "react";
import {
  BriefcaseBusiness,
  CheckCircle2,
  Users,
} from "lucide-react";

const ProblemSolutions: React.FC = () => {
  const customers = [
    "Discover offers from multiple types of businesses – food, fashion, beauty, services, and more.",
    "Find nearby deals easily with our location-based search.",
    "Save time by getting all offers in one place.",
    "Explore verified businesses and trusted offers.",
    "Never miss a deal that matches your interest.",
  ];

  const businesses = [
    "Reach more local customers with targeted promotions.",
    "Promote different types of offers with full control.",
    "Cost-effective solutions for businesses of all sizes.",
    "Track offer performance and audience engagement.",
    "Build a loyal customer base and grow your business.",
  ];

  return (
    <section className="border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-8 lg:px-10 lg:py-10">

        <p className="text-[10px] font-bold uppercase tracking-wider text-secondary">
          HOW WE SOLVE THESE PROBLEMS
        </p>

        <h2 className="mt-2 text-2xl font-extrabold text-[#0F1F3D]">
          OfferHub helps solve these challenges for both customers and
          businesses.
        </h2>

        <div className="mt-5 grid gap-4 lg:grid-cols-2">

          {/* Customers */}
          <div className="rounded-lg border border-[#CBD5E1] bg-[#F4F8FF] p-5">

            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-[#2563EB]" />

              <h3 className="text-sm font-bold text-[#2563EB]">
                For Customers
              </h3>
            </div>

            <ul className="mt-4 space-y-2">
              {customers.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />

                  <span className="text-xs leading-4 text-[#475569]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

          </div>

          {/* Businesses */}
          <div className="rounded-lg border border-[#CBD5E1] bg-[#F3FAF4] p-5">

            <div className="flex items-center gap-2">
              <BriefcaseBusiness className="h-5 w-5 text-green-600" />

              <h3 className="text-sm font-bold text-green-600">
                For Businesses
              </h3>
            </div>

            <ul className="mt-4 space-y-2">
              {businesses.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green-600" />

                  <span className="text-xs leading-4 text-[#475569]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

          </div>

        </div>
      </div>
    </section>
  );
};

export default ProblemSolutions;