import Link from "next/link";
import { BuildPipeline } from "@/components/BuildPipeline";
import { story } from "@/data/company";
import { featuredCourse, formatFee } from "@/data/courses";
import { routes } from "@/data/navigation";

export function Hero() {
  const facts = [
    { term: "Duration", value: featuredCourse.duration },
    { term: "Programme fee", value: formatFee(featuredCourse.fee) },
    { term: "Payment", value: "Flexible, 12 months" },
  ];

  return (
    <section className="grid-paper border-line relative border-b">
      <div className="wrap grid items-center gap-14 pt-14 pb-16 lg:grid-cols-[1.08fr_1fr] lg:gap-16 lg:pt-20 lg:pb-24">
        <div>
          <p className="kicker">{featuredCourse.name}</p>
          <h1 className="display">{story.heroTitle}</h1>
          <p className="lede mt-7">{story.heroBody}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={routes.course} className="btn btn-primary">
              Explore the programme
            </Link>
            <Link href={routes.enroll} className="btn btn-line">
              Enquire about admission
            </Link>
          </div>

          <dl className="border-line mt-12 grid max-w-xl grid-cols-3 gap-4 border-t pt-6">
            {facts.map((fact) => (
              <div key={fact.term}>
                <dt className="text-slate text-sm">{fact.term}</dt>
                <dd className="font-display mt-1 text-lg leading-tight font-semibold sm:text-xl">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <BuildPipeline />
      </div>
    </section>
  );
}
