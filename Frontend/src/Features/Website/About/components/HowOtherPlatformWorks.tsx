import React from "react";
import {
  ArrowRight,
  Bike,
  CreditCard,
  Smartphone,
  Store,
  Utensils,
} from "lucide-react";

const HowOtherPlatformsWork: React.FC = () => {
  const steps = [
    {
      icon: Smartphone,
      title: "Customer opens",
      subtitle: "the app",
    },
    {
      icon: Store,
      title: "Browses",
      subtitle: "restaurants or stores",
    },
    {
      icon: Utensils,
      title: "Chooses",
      subtitle: "food or product",
    },
    {
      icon: CreditCard,
      title: "Places order",
      subtitle: "and pays",
    },
    {
      icon: Bike,
      title: "Gets delivery",
      subtitle: "or pickup",
    },
  ];

  return (
    <section className="border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-9 lg:px-10 lg:py-10">

        {/* =========================
            SECTION HEADING
        ========================= */}

        <p className="text-[10px] font-bold uppercase tracking-wider text-secondary">
          HOW FOODMANDU & OTHERS WORK
        </p>

        <h2 className="mt-2 text-2xl font-extrabold text-[#0F1F3D] lg:text-[26px]">
          How Foodmandu & Others Work
        </h2>

        <p className="mt-1.5 max-w-3xl text-sm  leading-5 text-[#64748B]">
          Foodmandu and similar platforms connect customers with restaurants
          and stores, but their focus is limited.
        </p>

        {/* =========================
            PROCESS FLOW
        ========================= */}

        <div className="mt-7 flex flex-col items-center justify-center gap-3 lg:flex-row lg:items-start">

          {/* FOODMANDU */}
          <div className="flex h-[78px] w-full max-w-[130px] shrink-0 items-center justify-center rounded-lg bg-[#ED1C24] lg:w-[130px]">
            <span className="text-sm font-extrabold text-white">
              foodmandu
            </span>
          </div>

          <ArrowRight className="hidden mt-7 h-4 w-4 shrink-0 text-[#94A3B8] lg:block" />

          {/* STEPS */}
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <React.Fragment key={step.title}>

                <div className="flex w-full max-w-[125px] shrink-0 flex-col items-center text-center">

                  {/* ICON */}
                  <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full border border-[#CBD5E1] bg-white">
                    <Icon className="h-6 w-6 text-[#0F1F3D]" />
                  </div>

                  {/* STEP */}
                  <p className="mt-2 text-[8px] font-bold uppercase tracking-wide text-[#94A3B8]">
                    Step {index + 1}
                  </p>

                  {/* TITLE */}
                  <h3 className="mt-0.5 text-[11px] font-bold leading-4 text-[#0F1F3D]">
                    {step.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="text-[9px] leading-4 text-[#64748B]">
                    {step.subtitle}
                  </p>

                </div>

                {/* ARROW */}
                {index < steps.length - 1 && (
                  <ArrowRight className="hidden mt-7 h-4 w-4 shrink-0 text-[#94A3B8] lg:block" />
                )}

              </React.Fragment>
            );
          })}
        </div>

        {/* =========================
            LIMITATIONS
        ========================= */}

        <div className="mt-7 grid gap-4 lg:grid-cols-2">

          {/* CUSTOMERS */}
          <div className="rounded-lg border border-[#FECACA] bg-[#FFF8F8] p-4">

            <h3 className="text-sm font-bold text-[#ED1C24]">
              Limitations for Customers
            </h3>

            <ul className="mt-3 space-y-2">

              {[
                "Offers are limited to food and delivery.",
                "Hard to discover other types of local deals.",
                "No easy way to explore nearby non-food offers.",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-4 text-[#475569]"
                >
                  <span className="font-bold text-[#ED1C24]">
                    ✕
                  </span>

                  <span>{item}</span>
                </li>
              ))}

            </ul>
          </div>

          {/* BUSINESSES */}
          <div className="rounded-lg border border-[#FECACA] bg-[#FFF8F8] p-4">

            <h3 className="text-sm font-bold text-[#ED1C24]">
              Limitations for Businesses
            </h3>

            <ul className="mt-3 space-y-2">

              {[
                "Only restaurants and food stores are visible.",
                "Other businesses miss out on potential customers.",
                "Expensive promotions with limited control.",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs leading-4 text-[#475569]"
                >
                  <span className="font-bold text-[#ED1C24]">
                    ✕
                  </span>

                  <span>{item}</span>
                </li>
              ))}

            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HowOtherPlatformsWork;