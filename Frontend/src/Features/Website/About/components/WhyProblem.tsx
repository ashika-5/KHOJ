import React from "react";
import {
  AlertCircle,
  Search,
  Store,
  Users,
} from "lucide-react";

const WhyProblem: React.FC = () => {
  const problems = [
    {
      icon: Search,
      title: "Customers miss offers",
      description:
        "Many customers do not know when businesses are running promotions.",
    },
    {
      icon: AlertCircle,
      title: "Promotional campaigns may not reach customers",
      description:
        "Businesses often struggle to reach the right audience with their offers.",
    },
    {
      icon: Users,
      title: "People spend extra time",
      description:
        "Customers may need to search across different platforms to find suitable deals.",
    },
    {
      icon: Search,
      title: "There is no single place",
      description:
        "Offers from different local businesses are often scattered across multiple platforms.",
    },
    {
      icon: Store,
      title: "Businesses struggle to reach customers",
      description:
        "Local businesses need a simple way to promote their offers and attract nearby customers.",
    },
  ];

  return (
    <section className="border-b border-[#E2E8F0] bg-white">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-16 lg:px-10 lg:py-10">

        {/* Heading */}
        <div className="max-w-3xl">
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-secondary">
            WHY DID WE CREATE OFFERHUB?
          </p>

          <h2 className="text-3xl font-extrabold leading-tight text-[#0F1F3D] sm:text-4xl">
            Finding a good deal
            <br />
            should be simple.
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-6 text-[#64748B]">
            Offers from local businesses can be scattered across different
            platforms, making it difficult for customers to find the right
            deals and for businesses to reach the right audience.
          </p>
        </div>

        {/* Problem cards */}
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">

          {problems.map((problem) => {
            const Icon = problem.icon;

            return (
              <div
                key={problem.title}
                className="rounded-xl border border-gray-300 bg-white p-5"
              >
                <div className="flex items-start gap-4">

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-50">
                    <Icon className="h-4 w-4 text-[#ED1C24]" />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-[#0F1F3D]">
                      {problem.title}
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-[#64748B]">
                      {problem.description}
                    </p>
                  </div>

                </div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

export default WhyProblem;