import type { Metadata } from "next";
import { CareersSection } from "@/components/sections/CareersSection";
import { EnquiryBand } from "@/components/sections/EnquiryBand";
import { PageIntro } from "@/components/sections/PageIntro";
import { company } from "@/data/company";
import { routes } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Career Opportunities",
  description: `How ${company.brandName} prepares learners for careers in software development, data engineering and cloud technology.`,
  alternates: { canonical: routes.careers },
  openGraph: {
    title: `Career Opportunities | ${company.brandName}`,
    url: routes.careers,
  },
};

export default function CareersPage() {
  return (
    <>
      <PageIntro
        kicker="Careers"
        title="Learn the stack. Build the proof. Go for the role."
        lede="The programme is designed around three career directions in software. Here is how each stage of your learning connects to them."
      />
      <CareersSection showHead={false} />
      <EnquiryBand
        heading="Not sure which direction suits you?"
        text="Tell us your background and what you're aiming for. We'll talk you through how the programme fits."
      />
    </>
  );
}
