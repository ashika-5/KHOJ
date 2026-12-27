import {
  FaUserPlus,
  FaSearch,
  FaHeart,
  FaTag,

  FaChartLine,
} from "react-icons/fa";

import StepCard from "./StepCard";

const CustomerSteps = () => {
  const steps = [
    {
      number: "01",
      title: "Sign Up",
      description:
        "Create your free NepSave account in just a few minutes. Sign up to save your favourite offers and easily find them whenever you need them.",
      icon: <FaUserPlus />,
    },
    {
      number: "02",
      title: "Discover Local Offers",
      description:
        "Browse amazing offers by category, location, or business. Find discounts and deals from trusted businesses around you.",
      icon: <FaSearch />,
    },
    {
      number: "03",
      title: "Save Your Favourites",
      description:
        "Found an offer you love? Save it to your favourites so you can quickly find it again when you're ready to use it.",
      icon: <FaHeart />,
    },
    {
      number: "04",
      title: "Check Offer Details",
      description:
        "Before redeeming, check the discount, validity, terms and conditions, location, and redemption instructions.",
      icon: <FaTag />,
    },
    
    {
      number: "05",
      title: "Track & Discover More",
      description:
        "Keep coming back to discover new offers, save more money, and find exciting deals from businesses you love.",
      icon: <FaChartLine />,
    },
  ];

  return (
    <section className="bg-white py-10 md:py-3">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-8 lg:px-10 lg:py-10">
        
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full mb-10 bg-grey px-4 py-1 text-s font-semibold uppercase tracking-wide text-secondary">
            For Shoppers
          </span>

          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Discover, Save & Enjoy
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-600 md:text-base">
            Finding and using great offers is simple. Follow these six steps
            to make the most out of NepSave.
          </p>
        </div>

        {/* Customer Steps */}
        <div className="space-y-5">
          {steps.map((step, index) => (
            <StepCard
              key={step.number}
              number={step.number}
              title={step.title}
              description={step.description}
              icon={step.icon}
              reverse={index % 2 !== 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerSteps;