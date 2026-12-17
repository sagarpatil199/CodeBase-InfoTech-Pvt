import { FaqSection } from "@/components/home/FaqSection";
import {
  HomeHero,
  LaunchpadSection,
  StepsSection,
} from "@/components/home/HomeSections";
import { StagesPricing } from "@/components/home/StagesPricing";
import { CareersSection } from "@/components/sections/CareersSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <StepsSection />
      <LaunchpadSection />
      <FaqSection />
      <StagesPricing />
      <CareersSection />
      <ProjectsSection limit={3} />
    </>
  );
}
