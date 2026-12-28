import React from "react";
import { Headphones, ArrowRight } from "lucide-react";

const ContactCTA: React.FC = () => {
  const handleClick = () => {
    document.getElementById("contact-form")?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <section className="bg-[#F8FAFF] px-5 py-4 sm:px-6">
      <div className="mx-auto flex max-w-[1315px] items-center justify-between gap-6 rounded-lg border border-[#D6E2F5] bg-primary/10 px-6 py-5 md:px-8">
        {/* LEFT */}
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gray">
            <Headphones className="h-6 w-6 text-primary" />
          </div>

          <div>
            <h2 className="text-lg font-extrabold text-[#0F1F3D]">
              Still need help?
            </h2>

            <p className="mt-1 text-sm text-[#60789B]">
              Our support team is here to assist you anytime.
            </p>
          </div>
        </div>

        {/* BUTTON */}
        <button
          type="button"
          onClick={handleClick}
          className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1D4ED8]"
        >
          Send Us a Message
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
};

export default ContactCTA;
