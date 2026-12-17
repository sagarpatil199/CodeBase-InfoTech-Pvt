import { Check, Download } from "lucide-react";
import Link from "next/link";
import { highlights } from "@/data/company";
import {
  courseHref,
  featuredCourse,
  formatFee,
  type Course,
} from "@/data/courses";
import { routes } from "@/data/navigation";
import { SectionHead } from "./PageIntro";

/** Fee, duration and payment terms for one course. */
export function FeeCard({
  course,
  showDetailsLink = true,
}: {
  course: Course;
  showDetailsLink?: boolean;
}) {
  return (
    <div className="bg-ink rounded-[1.25rem] p-7 text-white sm:p-9">
      <p className="text-white/70">Programme fee</p>
      <p className="font-display mt-1 text-[3.25rem] leading-none font-bold tracking-[-0.04em]">
        {formatFee(course.fee)}
      </p>
      <p className="mt-3 text-white/80">
        For the full {course.duration.toLowerCase()} programme, all{" "}
        {course.stages.length} stages. {course.paymentSummary}
      </p>

      <h3 className="mt-7 font-sans text-base font-semibold">
        Payment options
      </h3>
      <ul className="mt-3 grid gap-2.5">
        {course.paymentOptions.map((option) => (
          <li key={option} className="flex gap-3 text-white/90">
            <Check
              className="text-marigold mt-1 size-4 shrink-0"
              strokeWidth={3}
              aria-hidden="true"
            />
            {option}
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col gap-3">
        <Link href={routes.enroll} className="btn btn-primary">
          Enquire about admission
        </Link>
        {showDetailsLink && (
          <Link href={courseHref(course)} className="btn btn-on-dark">
            See programme details
          </Link>
        )}
        {course.syllabusUrl && (
          <a href={course.syllabusUrl} className="btn btn-on-dark" download>
            <Download className="size-4" aria-hidden="true" />
            Download syllabus
          </a>
        )}
      </div>
    </div>
  );
}

/** Homepage block: what the programme is and what it costs. */
export function ProgrammeSection() {
  const course = featuredCourse;
  return (
    <section className="band" aria-labelledby="programme-title">
      <div className="wrap grid items-start gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <div>
          <SectionHead
            id="programme-title"
            kicker="One programme, one clear fee"
            title={course.name}
            lede={course.outcome}
          />
          <ul className="mt-10 grid gap-8 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {highlights.map((item) => (
              <li key={item.title} className="border-cobalt border-t-2 pt-4">
                <h3 className="h3">{item.title}</h3>
                <p className="text-slate mt-2 text-[0.9375rem]">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <FeeCard course={course} />
      </div>
    </section>
  );
}
