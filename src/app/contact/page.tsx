import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { PageIntro } from "@/components/sections/PageIntro";
import { company } from "@/data/company";
import { routes } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Enquire about courses or software development at ${company.brandName}, ${company.location.display}.`,
  alternates: { canonical: routes.contact },
  openGraph: { title: `Contact | ${company.brandName}`, url: routes.contact },
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        kicker="Contact"
        title="Let's talk about where you want to go."
        lede="Ask about the programme, the fee and how payment works, or tell us about a software project you need built."
      />
      <ContactSection />
    </>
  );
}
