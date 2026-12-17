import { AudienceSection } from "@/components/sections/AudienceSection";
import { CareersSection } from "@/components/sections/CareersSection";
import { EnquiryBand } from "@/components/sections/EnquiryBand";
import { GapSection } from "@/components/sections/GapSection";
import { Hero } from "@/components/sections/Hero";
import { ProgrammeSection } from "@/components/sections/ProgrammeSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StagesSection } from "@/components/sections/StagesSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <GapSection />
      <StagesSection />
      <ProgrammeSection />
      <CareersSection />
      <ProjectsSection limit={3} />
      <AudienceSection />
      <ServicesSection />
      <EnquiryBand />
    </>
  );
}
