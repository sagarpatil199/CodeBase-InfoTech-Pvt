import { Check, ChevronRight } from "lucide-react";
import Link from "next/link";
import { TechLogo } from "@/components/TechIcon";
import { contact } from "@/data/contact";
import { featuredCourse, formatFee } from "@/data/courses";
import { routes, stageAnchor } from "@/data/navigation";
import { learningStages } from "@/data/technologies";
import { Rise, Sparkle } from "./Decor";

/**
 * The five stages listed beside a sticky fee card. Stages are taught in
 * this order, so they are numbered.
 */
export function StagesPricing() {
  const course = featuredCourse;
  return (
    <section
      id="stages"
      className="bg-cobalt-tint band relative"
      aria-labelledby="stages-title"
    >
      <div className="wrap">
        <h2 id="stages-title" className="h2 text-center">
          Your Learning Stages
        </h2>
        <p className="lede mx-auto mt-4 text-center">
          {course.name}: five stages, one year, one fee.
        </p>

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-14">
          <ol>
            {learningStages.map((stage, i) => (
              <li
                key={stage.number}
                id={stageAnchor(stage.number)}
                className={`grid scroll-mt-28 gap-6 border-b border-dashed border-[#9BB7C9] px-5 py-9 sm:grid-cols-[13rem_1fr] sm:px-7 ${
                  i % 2 === 1 ? "bg-[#CDEBFA]" : ""
                }`}
              >
                <div>
                  <p className="text-marigold font-display text-sm font-semibold">
                    Stage {stage.number}
                  </p>
                  <h3 className="mt-1 text-2xl font-bold">{stage.title}</h3>
                  <Link
                    href={routes.enroll}
                    className={`btn btn-sm mt-5 ${i % 2 === 1 ? "btn-primary" : "btn-line"}`}
                  >
                    Enquire now
                  </Link>
                </div>
                <div>
                  <p className="text-slate text-[0.9375rem]">{stage.summary}</p>
                  <ul className="mt-4 grid gap-2">
                    {stage.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="flex items-center gap-2 text-[0.9375rem]"
                      >
                        <ChevronRight
                          className="size-3.5 shrink-0"
                          aria-hidden="true"
                        />
                        <TechLogo name={tech} className="size-4" />
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>

          <div className="relative lg:sticky lg:top-28">
            {/* Orbit ring and sparkle behind the card */}
            <svg
              viewBox="0 0 200 120"
              className="pointer-events-none absolute -top-12 -right-10 w-56"
              aria-hidden="true"
            >
              <ellipse
                cx="100"
                cy="60"
                rx="92"
                ry="28"
                transform="rotate(28 100 60)"
                fill="none"
                stroke="#14161F"
                strokeWidth="1.4"
              />
            </svg>
            <Sparkle className="-top-6 right-12 z-10" size={40} />

            <Rise className="soft-card relative px-7 py-10 text-center sm:px-9">
              <p className="font-display text-[0.8125rem] font-semibold tracking-[0.08em] uppercase">
                Programme fee
              </p>
              <p className="font-display text-marigold mt-3 text-[3.4rem] leading-none font-bold tracking-[-0.04em]">
                {formatFee(course.fee)}
              </p>
              <p className="font-display mt-2 text-lg">
                / full {course.duration.toLowerCase()} programme
              </p>

              <ul className="border-line mt-8 grid gap-4 border-t pt-8 text-left">
                {course.paymentOptions.map((option) => (
                  <li key={option} className="flex gap-3 text-[0.9375rem]">
                    <Check
                      className="mt-0.5 size-4 shrink-0"
                      strokeWidth={3}
                      aria-hidden="true"
                    />
                    {option}
                  </li>
                ))}
              </ul>

              <Link
                href={routes.enroll}
                className="btn btn-primary mt-9 w-full"
              >
                Enquire now
              </Link>
              <a
                href={`mailto:${contact.email.value}`}
                className="text-link font-display mt-5 inline-block text-xs tracking-[0.06em] uppercase"
              >
                Email us directly
              </a>
            </Rise>
          </div>
        </div>
      </div>
    </section>
  );
}
