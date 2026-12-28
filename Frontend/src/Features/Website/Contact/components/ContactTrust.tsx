import React from "react";
import { ShieldCheck, Headphones, Heart } from "lucide-react";

const ContactTrust: React.FC = () => {
  const items = [
    {
      icon: ShieldCheck,
      title: "Fast Response",
      description: "We reply as quickly as possible",
    },
    {
      icon: Headphones,
      title: "Dedicated Support",
      description: "Always here to help you",
    },
    {
      icon: Heart,
      title: "Your Satisfaction",
      description: "Our priority is you",
    },
  ];

  return (
    <section className="bg-[#F8FAFF] px-5 py-3 sm:px-6">
      <div className="mx-auto w-full max-w-[1400px] px-6 lg:px-10">
        <div className="grid grid-cols-1 overflow-hidden rounded-lg bg-secondary/10 border border-secondary/10 md:grid-cols-3">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`flex flex-col items-center justify-center px-6 py-3 text-center ${
                  index !== 0
                    ? "border-t border-[#BFD3F5] md:border-l md:border-t-0"
                    : ""
                }`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white">
                  <Icon className="h-5 w-5 text-[#2563EB]" />
                </div>

                <h3 className="mt-2 text-sm font-extrabold text-[#0F1F3D]">
                  {item.title}
                </h3>

                <p className="mt-1 text-xs text-[#60789B]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContactTrust;
