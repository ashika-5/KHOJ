
import { ArrowRight, Tag } from "lucide-react";
import { Link } from "react-router-dom";

function FinalCTA() {
  return (
    <section className="border-t border-[#E2E8F0] bg-[#F8FAFC]">

      <div className="mx-auto w-full max-w-[1400px] px-6 py-8 lg:px-10">

        <div className="flex flex-col gap-5 rounded-lg border border-[#CBD5E1] bg-primary/10 p-6 lg:flex-row lg:items-center lg:justify-between">

          {/* CTA Content */}
          <div>

            <p className="text-[10px] font-bold uppercase tracking-wider text-primary">
              GET STARTED
            </p>

            <h2 className="mt-2 text-xl font-extrabold text-[#0F1F3D]">
              A better way to discover offers.
            </h2>

            <p className="mt-1 text-[10px] text-[#64748B]">
              Start exploring and find something worth saving on.
              Your next great deal might be closer than you think.
            </p>

          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-2">

            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-[10px] font-bold text-white transition hover:opacity-90"
            >
              Get Started
              <ArrowRight size={14} />
            </Link>

            <Link
              to="/offers"
              className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] px-4 py-2.5 text-[10px] font-bold text-[#0F1F3D] transition hover:bg-white"
            >
              <Tag size={13} />
              Explore Offers
            </Link>

          </div>

        </div>

      </div>
    </section>
  );
}

export default FinalCTA;
