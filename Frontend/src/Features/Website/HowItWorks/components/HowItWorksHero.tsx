import { FaArrowRight, FaTag } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const HowItWorksHero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative h-[420px] w-full overflow-hidden bg-white sm:h-[360px] lg:h-[400px]">

      {/* LEFT DECORATION */}
      <div className="pointer-events-none absolute bottom-[-5px] left-0 hidden h-[220px] w-[300px] lg:block">
        <div className="absolute bottom-0 left-0 h-[145px] w-[255px] rounded-tr-[90px] bg-[#F0F5FF]" />
        <div className="absolute bottom-0 left-[48px] h-[105px] w-[38px] bg-[#E7EEFC]" />
        <div className="absolute bottom-0 left-[88px] h-[135px] w-[45px] bg-[#EAF1FE]" />
        <div className="absolute bottom-0 left-[138px] h-[88px] w-[42px] bg-[#E5EDFC]" />

        <div className="absolute left-[65px] top-[30px] flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#EAF1FF]">
          <div className="h-[18px] w-[18px] rounded-full bg-white" />
        </div>

        <div className="absolute bottom-0 left-[108px] h-[108px] w-[76px] rounded-b-[10px] bg-[#2563EB]">
          <div className="absolute -top-[25px] left-[20px] h-[34px] w-[36px] rounded-t-full border-[4px] border-b-0 border-[#2563EB]" />
          <span className="absolute inset-0 flex items-center justify-center text-[38px] font-bold text-white">
            %
          </span>
        </div>

        <div className="absolute bottom-0 left-[170px] h-[52px] w-[58px] rounded-md bg-[#FF626D]">
          <div className="absolute left-1/2 top-0 h-full w-[9px] -translate-x-1/2 bg-white/80" />
          <div className="absolute left-0 top-1/2 h-[9px] w-full -translate-y-1/2 bg-white/80" />
        </div>
      </div>

      {/* RIGHT DECORATION */}
      <div className="pointer-events-none absolute bottom-[-5px] right-0 hidden h-[220px] w-[320px] lg:block">
        <div className="absolute bottom-0 right-0 h-[150px] w-[240px] rounded-tl-[110px] bg-[#F2F7FF]" />

        <div className="absolute bottom-0 right-[78px] h-[178px] w-[108px] rounded-[20px] border-[5px] border-[#8DB4FF] bg-white">
          <div className="absolute left-1/2 top-[7px] h-[5px] w-[40px] -translate-x-1/2 rounded-full bg-[#DCE4F1]" />

          <div className="absolute left-1/2 top-[58px] flex h-[44px] w-[44px] -translate-x-1/2 items-center justify-center rounded-lg bg-[#EF3340] text-white">
            <FaTag />
          </div>

          <div className="absolute left-0 right-0 top-[114px] text-center">
            <span className="text-[12px] font-bold text-[#0F1F3D]">
              Khoj
            </span>
          </div>
        </div>

        <div className="absolute right-[38px] top-[8px] flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#FF5B65] text-[18px] font-bold text-white">
          %
        </div>

        <div className="absolute bottom-0 right-0">
          <div className="mb-[-4px] h-[11px] w-[58px] rounded-full border border-[#DDA81B] bg-[#F7C548]" />
          <div className="mb-[-4px] h-[11px] w-[70px] rounded-full border border-[#DDA81B] bg-[#F5B72D]" />
          <div className="h-[11px] w-[58px] rounded-full border border-[#DDA81B] bg-[#F7C548]" />
        </div>
      </div>

      {/* CONTENT */}
      <div className="relative mx-auto flex h-full max-w-[1100px] flex-col items-center justify-center px-6 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
          Simple. Smart. Rewarding.
        </p>

        <h1 className="mt-2 text-[38px] font-bold leading-[1.08] tracking-[-1px] text-text sm:text-[40px]">
          How Khoj Works
        </h1>

        <p className="mt-4 max-w-[650px] text-[14px] leading-[22px] text-[#60789B] sm:text-[16px]">
          Discover local offers, save your favorites, and enjoy exclusive
          <br className="hidden sm:block" />
          deals from businesses you trust.
        </p>

        <button
          type="button"
          onClick={() => navigate("/browse-offer")}
          className="mt-6 flex h-[42px] items-center gap-2 rounded-lg bg-primary px-6 text-[13px] font-semibold text-white transition hover:bg-[#1D4ED8]"
        >
          Browse Categories
          <FaArrowRight className="text-[10px]" />
        </button>
      </div>
    </section>
  );
};

export default HowItWorksHero;