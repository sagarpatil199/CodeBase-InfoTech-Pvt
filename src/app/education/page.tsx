import type { Metadata } from "next";
import { EnquiryBand } from "@/components/sections/EnquiryBand";
import { PageIntro } from "@/components/sections/PageIntro";
import { ProgrammeSection } from "@/components/sections/ProgrammeSection";
import { StagesSection } from "@/components/sections/StagesSection";
import { company } from "@/data/company";
import { featuredCourse } from "@/data/courses";
import { routes } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Courses",
  description: `Courses at ${company.brandName}: the one-year ${featuredCourse.name}, with practical training and real-time projects.`,
  alternates: { canonical: routes.education },
  openGraph: { title: `Courses | ${company.brandName}`, url: routes.education },
};

export default function EducationPage() {
  return (
    <>
      <PageIntro
        kicker="Courses"
        title="One focused programme instead of a dozen short courses."
        lede={`The ${featuredCourse.name} covers the full journey of a modern application, so you learn how the pieces fit, not just what each one does.`}
      />
      <ProgrammeSection />
      <StagesSection />
      <EnquiryBand />
    </>
  );
}
