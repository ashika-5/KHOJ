import React from "react";

import AboutHero from "../components/AboutHero";
import WhyProblem from "../components/WhyProblem";
import HowOtherPlatformsWork from "../components/HowOtherPlatformWorks";
import ProblemSolutions from "../components/ProblemSolutions";
import WhyOfferHub from "../components/WhyKhoj";
import HowOfferHubWorks from "../components/HowKhojWorks";
import WhatWeProvide from "../components/WhatWeProvide";
import WhatMakesDifferent from "../components/WhatMakesDifferent";

import AboutCTA from "../components/AboutCTA";

const AboutPage: React.FC = () => {
  return (
    <main className="bg-white">

      {/* =========================
          ABOUT HERO
      ========================= */}
      <AboutHero />

      {/* =========================
          WHY DID WE CREATE OFFERHUB?
      ========================= */}
      <WhyProblem />

      {/* =========================
          HOW FOODMANDU & OTHERS WORK
      ========================= */}
      <HowOtherPlatformsWork />

      {/* =========================
          HOW WE SOLVE THESE PROBLEMS
      ========================= */}
      <ProblemSolutions />

      {/* =========================
          WHY OFFERHUB?
      ========================= */}
      <WhyOfferHub />

      {/* =========================
          HOW OFFERHUB WORKS
      ========================= */}
      <HowOfferHubWorks />

      {/* =========================
          WHAT WE PROVIDE
      ========================= */}
      <WhatWeProvide />

      {/* =========================
          WHAT MAKES OFFERHUB DIFFERENT
      ========================= */}
     <WhatMakesDifferent />
      {/* =========================
          MEET THE TEAM
      ========================= */}
   {/* <Team /> */}

      {/* =========================
          FINAL CTA
      ========================= */}
      <AboutCTA />

    </main>
  );
};

export default AboutPage;