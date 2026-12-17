import type { Metadata } from "next";
import { EnquiryBand } from "@/components/sections/EnquiryBand";
import { PageIntro } from "@/components/sections/PageIntro";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { company } from "@/data/company";
import { routes } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Project Concepts",
  description: `Illustrative example project concepts built on the technology stack taught at ${company.brandName}: React.js, .NET, SQL databases, Azure Cloud and Databricks.`,
  alternates: { canonical: routes.projects },
  openGraph: {
    title: `Project Concepts | ${company.brandName}`,
    url: routes.projects,
  },
};

export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        kicker="Project concepts"
        title="See how the whole stack fits together."
        lede="These are illustrative example concepts, not delivered client work or student projects. Each one shows how technologies from different stages connect in a working application."
      />
      <ProjectsSection showHead={false} />
      <EnquiryBand />
    </>
  );
}
