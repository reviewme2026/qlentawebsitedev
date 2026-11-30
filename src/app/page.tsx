import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { ProblemSolutionSection } from "@/components/home/ProblemSolutionSection";
import { WhatWeBuildSection } from "@/components/home/WhatWeBuildSection";
import { LiveDemoSection } from "@/components/home/LiveDemoSection";
import { IndustrySolutionsSection } from "@/components/home/IndustrySolutionsSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { WhyQlentaSection } from "@/components/home/WhyQlentaSection";
import { IntegrationsSection } from "@/components/home/IntegrationsSection";
import { BusinessOutcomesSection } from "@/components/home/BusinessOutcomesSection";
import { PricingSection } from "@/components/home/PricingSection";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProblemSolutionSection />
      <WhatWeBuildSection />
      <LiveDemoSection />
      <IndustrySolutionsSection />
      <HowItWorksSection />
      <WhyQlentaSection />
      <IntegrationsSection />
      <BusinessOutcomesSection />
      <PricingSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
