"use client";

import { SiteShell } from "@/components/SiteShell";
import { HeroSection } from "@/components/HeroSection";
import { StatsBar } from "@/components/StatsBar";
import { ClientsSection } from "@/components/ClientsSection";
import { WhatWeBuildSection } from "@/components/WhatWeBuildSection";
import { IndustriesSection } from "@/components/IndustriesSection";
import { VisualShowcase } from "@/components/VisualShowcase";
import { ProjectsSection } from "@/components/ProjectsSection";
import { StoriesSection } from "@/components/StoriesSection";
import { QualityTechSection } from "@/components/QualityTechSection";
import { WhySection } from "@/components/WhySection";
import { LeadCtaSection } from "@/components/LeadCtaSection";
import { BlogSection } from "@/components/BlogSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FaqSection } from "@/components/FaqSection";

export function HomeClient() {
  return (
    <SiteShell>
      {({ onOpenInquiry }) => (
        <>
          <HeroSection />
          <StatsBar />
          <ClientsSection />
          <WhatWeBuildSection onOpenInquiry={onOpenInquiry} />
          <IndustriesSection />
          <VisualShowcase />
          <ProjectsSection onOpenInquiry={onOpenInquiry} />
          <StoriesSection onOpenInquiry={onOpenInquiry} />
          <QualityTechSection />
          <WhySection onOpenInquiry={onOpenInquiry} />
          <LeadCtaSection />
          <BlogSection />
          <TestimonialsSection />
          <FaqSection />
        </>
      )}
    </SiteShell>
  );
}
