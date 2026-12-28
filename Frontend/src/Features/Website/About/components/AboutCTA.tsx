import React from "react";
import { ArrowRight, Tag } from "lucide-react";

const AboutCTA: React.FC = () => {
  return (
    <section className="border-t border-[#E2E8F0] bg-[#F8FAFC]">
      
      <div className="mx-auto w-full max-w-[1400px] px-6 py-8 lg:px-10">

        <div className="flex flex-col gap-5 rounded-lg border border-[#CBD5E1] bg-primary/10 p-6 lg:flex-row lg:items-center lg:justify-between">

          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#ED1C24]">
              DISCOVER MORE
            </p>

            <h2 className="mt-2 text-xl font-extrabold text-[#0F1F3D]">
              Find your next great offer.
            </h2>

            <p className="mt-1 text-[10px] text-[#64748B]">
              Explore local businesses, discover special deals, and get more
              value from every purchase.
            </p>
          </div>

          <div className="flex gap-2">

            <a
              href="/offers"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-[10px] font-bold text-white"
            >
              Explore Offers
              <ArrowRight size={14} />
            </a>

            <a
              href="/categories"
              className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] px-4 py-2.5 text-[10px] font-bold text-[#0F1F3D]"
            >
              <Tag size={13} />
              Categories
            </a>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutCTA;