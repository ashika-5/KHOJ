import React from "react";
import { ArrowLeft } from "lucide-react";
import contactHeroImage from "../../../../assets/images/Contact/contact-hero.png";

const ContactHero: React.FC = () => {
  return (
    <section className="border-b border-gray-300 bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-5  lg:grid-cols-2 lg:px-8 lg:py-10">
        
        
        {/* LEFT */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE6FF] bg-[#EEF4FF] px-3 py-1.5 text-xs font-semibold text-primary">
            <ArrowLeft className="h-3.5 w-3.5" />
            We're Here To Help
          </div>

          <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-text sm:text-5xl">
            Contact <span className="text-primary">Us</span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-6 text-text sm:text-base">
            Have questions or need assistance? Our team is here to help. Reach
            out to us and we'll get back to you as soon as possible.
          </p>
        </div>

        {/* RIGHT */}
        <div className="flex items-center justify-center">
          <img
            src={contactHeroImage}
            alt="OfferHub shopping offers"
            className="h-auto w-full max-w-[500px] object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
