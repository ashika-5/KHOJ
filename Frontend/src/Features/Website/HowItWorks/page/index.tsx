import HowItWorksHero from "../components/HowItWorksHero";
import CustomerSteps from "../components/CustomerSteps";

import FinalCTA from "../components/FinalCTA";
import BusinessSteps from "../components/BusinessSteps";
const HowItWorks = () => {
  return (
    <div className="bg-white">
      {/* Hero - keep your existing design */}
      <HowItWorksHero />

      {/* How NepSave works for customers */}
      <CustomerSteps />

      {/* How NepSave works for businesses */}
   <BusinessSteps />

      {/* CTA - keep your existing design */}
      <FinalCTA />
    </div>
  );
};

export default HowItWorks;