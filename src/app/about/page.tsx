import type { Metadata } from "next";
import Link from "next/link";
import { AudienceSection } from "@/components/sections/AudienceSection";
import { EnquiryBand } from "@/components/sections/EnquiryBand";
import { PageIntro } from "@/components/sections/PageIntro";
import { company, story } from "@/data/company";
import { routes } from "@/data/navigation";

export const metadata: Metadata = {
  title: "About Us",
  description: `${company.brandName} is an ${company.instituteType} in ${company.location.display}, focused on practical, project-led training in software development and data engineering.`,
  alternates: { canonical: routes.about },
  openGraph: { title: `About ${company.brandName}`, url: routes.about },
};

const facts = [
  ["Legal name", company.legalName],
  ["Company status", company.status],
  ["CIN", company.cin],
  ["Incorporated", company.incorporationDate],
  ["Registered location", company.location.display],
  [
    "Business classification",
    `${company.classification} (NIC ${company.nicCode})`,
  ],
  ["Primary business", company.primaryBusiness],
  ["Secondary business", company.secondaryBusiness],
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        kicker={`About ${company.brandName}`}
        title={story.aboutTitle}
      />

      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div>
            {story.aboutBody.map((para) => (
              <p key={para.slice(0, 20)} className="lede mb-6 max-w-2xl">
                {para}
              </p>
            ))}
            <p className="font-display mt-10 text-[2rem] leading-tight font-bold tracking-[-0.03em]">
              {company.tagline}
            </p>
            <p className="text-slate mt-3 max-w-xl">{company.aim}</p>
            <Link
              href={`${routes.course}#journey`}
              className="btn btn-line mt-8"
            >
              See the five stages
            </Link>
          </div>

          <div className="border-line bg-surface self-start rounded-[1.25rem] border">
            <h2 className="border-line border-b px-6 py-5 font-sans text-lg font-semibold tracking-normal sm:px-7">
              Company details
            </h2>
            <dl className="divide-line divide-y px-6 sm:px-7">
              {facts.map(([label, value]) => (
                <div key={label} className="py-3.5">
                  <dt className="text-slate text-sm">{label}</dt>
                  <dd className="font-medium break-words">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <AudienceSection />
      <EnquiryBand />
    </>
  );
}
