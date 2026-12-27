import {
  FaStore,
  FaTag,
  FaBullhorn,
  FaChartBar,
  FaEye,
  FaChartLine,
} from "react-icons/fa";

import StepCard from "./StepCard";

const BusinessSteps = () => {
  const steps = [
    {
      number: "01",
      title: "Create Your Business",
      description:
        "Register your business on NepSave and create a professional business profile so customers can discover and learn more about you.",
      icon: <FaStore />,
    },
    {
      number: "02",
      title: "Create an Offer",
      description:
        "Create attractive offers by adding your discount, offer details, images, location, validity, and terms and conditions.",
      icon: <FaTag />,
    },
    {
      number: "03",
      title: "Publish Your Offer",
      description:
        "Review your offer and publish it on NepSave so customers can discover your deals while browsing offers around them.",
      icon: <FaBullhorn />,
    },
    {
      number: "04",
      title: "Reach More Customers",
      description:
        "Get your offers in front of potential customers who are looking for great deals and businesses in your area.",
      icon: <FaEye />,
    },
    {
      number: "05",
      title: "Track Your Performance",
      description:
        "Monitor your offer performance and understand how customers are interacting with your offers through views, clicks, and redemptions.",
      icon: <FaChartBar />,
    },
    {
      number: "06",
      title: "Grow Your Business",
      description:
        "Use your insights and customer reach to improve your offers, attract more customers, increase sales, and grow your business.",
      icon: <FaChartLine />,
    },
  ];

  return (
    <section className="bg-gray-50 py-16 md:py-20">
      <div className="mx-auto w-full max-w-[1400px] px-6 py-8 lg:px-10 lg:py-2">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full bg-gray px-4 py-1 text-s font-semibold uppercase tracking-wide text-secondary">
            For Businesses
          </span>

          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Grow Your Business with NepSave
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-600 md:text-base">
            Connect with more customers, promote your offers, and grow your
            business with a simple and powerful platform.
          </p>
        </div>

        {/* Business Steps */}
        <div className="space-y-5">
          {steps.map((step, index) => (
            <StepCard
              key={step.number}
              number={step.number}
              title={step.title}
              description={step.description}
              icon={step.icon}
              reverse={index % 2 === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessSteps;