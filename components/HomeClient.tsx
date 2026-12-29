"use client";

import { SiteShell } from "@/components/SiteShell";
import { HeroSection } from "@/components/HeroSection";
import { StatsBar } from "@/components/StatsBar";
import { WhatWeBuildSection } from "@/components/WhatWeBuildSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { CitiesSection } from "@/components/CitiesSection";
import { StoriesSection } from "@/components/StoriesSection";
import { QualityTechSection } from "@/components/QualityTechSection";
import { WhySection } from "@/components/WhySection";
import { TrustedSection } from "@/components/TrustedSection";
import { LeadCtaSection } from "@/components/LeadCtaSection";
import { BlogSection } from "@/components/BlogSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { TestimonialImagesSlider } from "@/components/TestimonialImagesSlider";
import { FaqSection } from "@/components/FaqSection";

export function HomeClient() {
  return (
    <SiteShell>
      {({ selectedCity, onSelectCity, onOpenInquiry }) => (
        <>
          <HeroSection />
          <StatsBar />
          <WhatWeBuildSection onOpenInquiry={onOpenInquiry} />
          <ProjectsSection onOpenInquiry={onOpenInquiry} />
          <CitiesSection
            onSelectCity={onSelectCity}
            onOpenInquiry={onOpenInquiry}
          />
          <StoriesSection onOpenInquiry={onOpenInquiry} />
          <QualityTechSection />
          <WhySection onOpenInquiry={onOpenInquiry} />
          <TrustedSection onOpenInquiry={onOpenInquiry} />
          <LeadCtaSection
            selectedCity={selectedCity}
            onSelectCity={onSelectCity}
          />
          <BlogSection />
          <TestimonialsSection />
          <FaqSection />
        </>
      )}
    </SiteShell>
  );
}
