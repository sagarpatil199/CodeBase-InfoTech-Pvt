import type { Metadata } from "next";
import { BuildPipeline } from "@/components/BuildPipeline";
import { TechLogo } from "@/components/TechIcon";
import { EnquiryBand } from "@/components/sections/EnquiryBand";
import { PageIntro } from "@/components/sections/PageIntro";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { StagesSection } from "@/components/sections/StagesSection";
import { company } from "@/data/company";
import { routes } from "@/data/navigation";
import { allTechnologies } from "@/data/technologies";

export const metadata: Metadata = {
  title: "Technologies",
  description: `Technologies taught at ${company.brandName}: ${allTechnologies.join(", ")}.`,
  alternates: { canonical: routes.technologies },
  openGraph: {
    title: `Technologies | ${company.brandName}`,
    url: routes.technologies,
  },
};

export default function TechnologiesPage() {
  return (
    <>
      <PageIntro
        kicker="Technologies"
        title="The stack companies build on, taught in the order they use it."
        lede="Every technology here is part of the programme. You learn them across five stages, from the interface people see to the data behind it."
      >
        <ul
          className="mt-10 flex flex-wrap gap-2.5"
          aria-label="All technologies"
        >
          {allTechnologies.map((tech) => (
            <li key={tech} className="chip py-1.5 text-[0.9375rem]">
              <TechLogo name={tech} className="size-[1.1rem]" />
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-12 max-w-2xl">
          <BuildPipeline />
        </div>
      </PageIntro>
      <StagesSection showHead={false} id="stages" />
      <ProjectsSection limit={2} />
      <EnquiryBand />
    </>
  );
}
