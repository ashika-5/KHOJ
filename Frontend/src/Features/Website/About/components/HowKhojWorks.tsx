import React from "react";
import {
  ArrowRight,
  Heart,
  Search,
  Users,
} from "lucide-react";

const HowKhojWorks: React.FC = () => {
  const steps = [
    {
      number: "1.",
      icon: Search,
      title: "Discover",
      description:
        "Customers browse and search for offers based on what they need.",
      bg: "bg-blue-50",
      color: "text-[#2563EB]",
    },
    {
      number: "2.",
      icon: Users,
      title: "Connect",
      description:
        "Businesses publish offers and connect with customers looking for deals.",
      bg: "bg-green-50",
      color: "text-green-600",
    },
    {
      number: "3.",
      icon: Heart,
      title: "Save",
      description:
        "Customers can save their favorite offers and easily return to them later.",
      bg: "bg-red-50",
      color: "text-[#ED1C24]",
    },
  ];

  return (
    <section className="border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-8 lg:px-10 lg:py-10">

        <p className="text-[10px] font-bold uppercase tracking-wider text-secondary">
          HOW OFFERHUB WORKS
        </p>

        <h2 className="mt-2 text-2xl font-extrabold text-[#0F1F3D]">
          Simple from discovery to connection.
        </h2>

        <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <React.Fragment key={step.number}>

                <div className="flex-1 rounded-lg border border-[#CBD5E1] bg-white p-4">

                  <div className="flex items-center gap-3">

                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full ${step.bg}`}
                    >
                      <Icon className={`h-5 w-5 ${step.color}`} />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-[#64748B]">
                        {step.number}
                      </p>

                      <h3 className="text-s font-bold text-[#0F1F3D]">
                        {step.title}
                      </h3>
                    </div>

                  </div>

                  <p className="mt-3 text-xs leading-4 text-[#64748B]">
                    {step.description}
                  </p>

                </div>

                {index < steps.length - 1 && (
                  <ArrowRight className="hidden h-4 w-4 shrink-0 text-[#94A3B8] lg:block" />
                )}

              </React.Fragment>
            );
          })}

        </div>

        {/* Bottom process */}
        <div className="mt-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-[#475569]">

            <span>Business Creates Offer</span>
            <span className="text-[#94A3B8]">→</span>

            <span>Verification / Approval</span>
            <span className="text-[#94A3B8]">→</span>

            <span className="text-[#ED1C24]">OfferHub Platform</span>
            <span className="text-[#94A3B8]">→</span>

            <span className="text-[#2563EB]">Customer Discovery</span>
            <span className="text-[#94A3B8]">→</span>

            <span>Visit Business</span>

          </div>

        </div>

      </div>
    </section>
  );
};

export default HowKhojWorks;