
import { FaArrowRight, FaGift } from "react-icons/fa";

interface FinalCTAProps {
  onBrowseOffers?: () => void;
  onExploreCategories?: () => void;
}

const FinalCTA = ({ onBrowseOffers, onExploreCategories }: FinalCTAProps) => {
  return (
    <section className="mx-auto max-w-[1400px] px-6 pb-8 lg:px-10">
      <div className="relative overflow-hidden rounded-lg bg-secondary/10 border border-secondary/10 px-6 py-10">
        {/* Decorative circles */}
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-secondary/10" />

        <div className="absolute -bottom-12 -left-8 h-28 w-28 rounded-full bg-secondary/10" />

        <div className="relative flex flex-col items-center justify-between gap-5 md:flex-row">
          {/* Icon + text */}
          <div className="flex items-center gap-4">
            <div className="hidden h-16 w-16 items-center justify-center rounded-lg bg-gray sm:flex">
              <FaGift className="text-2xl text-secondary" />
            </div>

            <div>
              <h2 className="text-center text-[22px] font-bold text-[#0F1F3D] md:text-left">
                Ready to find your next great deal?
              </h2>

              <p className="mt-1 text-center text-[12px] text-[#60789B] md:text-left">
                Explore thousands of offers from top
                 businesses and start saving
                today.
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={onBrowseOffers}
              className="flex h-9 items-center gap-2 rounded-md bg-secondary px-5 text-[12px] font-semibold text-white transition hover:bg-[#1D4ED8]"
            >
              Browse Offers
              <FaArrowRight className="text-[8px]" />
            </button>

            <button
              type="button"
              onClick={onExploreCategories}
              className="h-9 rounded-md border border-gray-300 bg-white px-5 text-[12px] font-semibold text-[#2563EB] transition hover:bg-[#F5F8FF]"
            >
              Explore Categories
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
