import type { Metadata } from "next";
import { EnquiryBand } from "@/components/sections/EnquiryBand";
import { PageIntro } from "@/components/sections/PageIntro";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { company } from "@/data/company";
import { routes } from "@/data/navigation";
import { servicesIntro } from "@/data/services";

export const metadata: Metadata = {
  title: "Software Development",
  description: `${company.brandName} offers software development alongside IT training, built on the technologies we teach.`,
  alternates: { canonical: routes.services },
  openGraph: {
    title: `Software Development | ${company.brandName}`,
    url: routes.services,
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        kicker="Software development"
        title={servicesIntro.heading}
        lede={servicesIntro.body}
      />
      <ServicesSection showHead={false} />
      <EnquiryBand
        heading="Have a software project in mind?"
        text="Tell us what you want to build and who will use it. We reply by email."
        label="Discuss your project"
        href={routes.discussProject}
      />
    </>
  );
}
