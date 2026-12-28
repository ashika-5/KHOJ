import React from "react";
import {
  BriefcaseBusiness,
  CheckCircle2,
  Users,
} from "lucide-react";

const WhyKhoj: React.FC = () => {
  const customerItems = [
    "Browse offers from multiple businesses.",
    "Search for specific deals.",
    "Filter offers by category and location.",
    "Discover nearby offers.",
    "Save favorite offers.",
    "View business and offer details.",
    "Navigate to the business location.",
  ];

  const businessItems = [
    "Create and manage promotional offers.",
    "Upload promotional images.",
    "Build their business presence.",
    "Reach customers looking for deals.",
    "Monitor their published offers.",
    "Manage publishing tokens.",
    "View token transaction history.",
    "Promote offers through the platform.",
  ];

  return (
    <section className="border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-8 lg:px-10 lg:py-10">

        <p className="text-[10px] font-bold uppercase tracking-wider text-secondary">
          WHAT PROBLEM DO WE SOLVE?
        </p>

        <h2 className="mt-2 text-2xl font-extrabold text-[#0F1F3D]">
          One Problem. Two Sides. One Platform.
        </h2>

        <div className="relative mt-5 grid gap-4 lg:grid-cols-2">

          {/* Customer */}
          <div className="rounded-lg border border-[#CBD5E1] bg-[#F4F8FF] p-5">

            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-[#2563EB]" />

              <h3 className="text-sm font-bold text-[#2563EB]">
                For Customers
              </h3>
            </div>

            <div className="mt-4 space-y-2">
              {customerItems.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />

                  <p className="text-xs leading-4 text-[#475569]">
                    {item}
                  </p>
                </div>
              ))}
            </div>

          </div>

          {/* Business */}
          <div className="rounded-lg border border-[#CBD5E1] bg-[#F3FAF4] p-5">

            <div className="flex items-center gap-2">
              <BriefcaseBusiness className="h-5 w-5 text-green-600" />

              <h3 className="text-sm font-bold text-green-600">
                For Businesses
              </h3>
            </div>

            <div className="mt-4 space-y-2">
              {businessItems.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-green-600" />

                  <p className="text-xs leading-4 text-[#475569]">
                    {item}
                  </p>
                </div>
              ))}
            </div>

          </div>

         

        </div>

      </div>
    </section>
  );
};

export default WhyKhoj;