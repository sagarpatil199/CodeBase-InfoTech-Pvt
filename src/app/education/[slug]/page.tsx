import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EnquiryBand } from "@/components/sections/EnquiryBand";
import { FeeCard } from "@/components/sections/ProgrammeSection";
import { StagesSection } from "@/components/sections/StagesSection";
import { company, highlights } from "@/data/company";
import { courseHref, courses, formatFee } from "@/data/courses";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) return {};
  const description = `${course.name} at ${company.brandName}. Duration: ${course.duration}. Programme fee: ${formatFee(course.fee)}. ${course.paymentSummary}`;
  return {
    title: course.name,
    description,
    alternates: { canonical: courseHref(course) },
    openGraph: { title: course.name, description, url: courseHref(course) },
  };
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) notFound();

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    description: course.outcome,
    provider: { "@type": "Organization", name: company.brandName },
    offers: {
      "@type": "Offer",
      price: course.fee.amount,
      priceCurrency: course.fee.currency,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />

      <section className="grid-paper border-line border-b">
        <div className="wrap grid items-start gap-12 pt-16 pb-16 lg:grid-cols-[1.3fr_1fr] lg:gap-16 lg:pt-24 lg:pb-24">
          <div>
            <p className="kicker">Programme details</p>
            <h1 className="display">{course.name}</h1>
            <p className="font-display text-cobalt-deep mt-7 text-2xl font-semibold tracking-[-0.02em]">
              {course.outcome}
            </p>
            <ul className="mt-10 grid gap-6 sm:grid-cols-3">
              {highlights.map((item) => (
                <li key={item.title} className="border-cobalt border-t-2 pt-4">
                  <h2 className="h3">{item.title}</h2>
                  <p className="text-slate mt-1.5 text-[0.9375rem]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <FeeCard course={course} showDetailsLink={false} />
        </div>
      </section>

      <StagesSection id="journey" />
      <EnquiryBand />
    </>
  );
}
