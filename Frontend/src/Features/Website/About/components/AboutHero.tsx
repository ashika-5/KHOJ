import React from "react";


import abouttHeroImage from "../../../../assets/images/About/about-heroo.png";

const AboutHero: React.FC = () => {
  return (
   <section className="border-b border-[#E2E8F0] bg-white pt-16">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-8 lg:px-10 lg:py-3">

        <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr]">

          {/* LEFT */}
          <div>

            <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-primary">
              ABOUT OFFERHUB
            </p>

            <h1 className="max-w-xl text-4xl font-extrabold leading-[1.08] tracking-tight text-[#0F1F3D] lg:text-[42px]">
              Making Local Offers
              <br />
              Easier to{" "}
              <span className="text-[#ED1C24]">Discover</span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-6 text-[#475569]">
              OfferHub brings local businesses and customers together in one
              place, making it easier to discover, share, and access
              promotional offers, discounts, and special deals.
            </p>

           
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex items-center justify-center">
            <img
              src={abouttHeroImage}
              alt="OfferHub - Discover local offers"
              className="h-auto w-full max-w-[450px] object-contain"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutHero;