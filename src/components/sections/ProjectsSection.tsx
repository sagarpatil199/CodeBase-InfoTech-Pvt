import Link from "next/link";
import { Fragment } from "react";
import { TechLogo } from "@/components/TechIcon";
import { routes } from "@/data/navigation";
import { projectConceptLabel, projectConcepts } from "@/data/projects";
import { SectionHead } from "./PageIntro";

/** A project's architecture as connected boxes, in the order data flows. */
function Flow({ steps }: { steps: string[] }) {
  return (
    <ol
      className="flex flex-wrap items-center gap-y-2"
      aria-label="How it connects"
    >
      {steps.map((step, i) => (
        <Fragment key={step}>
          {i > 0 && (
            <li aria-hidden="true" className="bg-line h-px w-5 sm:w-7" />
          )}
          <li className="border-line bg-surface inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium">
            <TechLogo name={step} className="size-4" />
            {step}
          </li>
        </Fragment>
      ))}
    </ol>
  );
}

/**
 * Example project concepts. These are illustrations of what the stack can
 * build, not delivered client work or real student projects, and every one
 * is labelled that way.
 */
export function ProjectsSection({
  limit,
  showHead = true,
}: {
  limit?: number;
  showHead?: boolean;
}) {
  const items = limit ? projectConcepts.slice(0, limit) : projectConcepts;
  return (
    <section
      className="band"
      aria-labelledby={showHead ? "projects-title" : undefined}
    >
      <div className="wrap">
        {showHead && (
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHead
              id="projects-title"
              kicker="What you could build"
              title="Projects that connect the whole stack."
              lede="Learning one technology at a time is only half of it. These concepts show how the pieces you learn fit together in a working application."
            />
            {limit && (
              <Link href={routes.projects} className="btn btn-line shrink-0">
                See all {projectConcepts.length} concepts
              </Link>
            )}
          </div>
        )}

        <ul className={`border-line grid border-t ${showHead ? "mt-12" : ""}`}>
          {items.map((project) => (
            <li
              key={project.title}
              className="border-line grid gap-5 border-b py-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12"
            >
              <div>
                <p className="text-slate text-sm">
                  {project.category}{" "}
                  <span className="text-slate/70">
                    ({projectConceptLabel.toLowerCase()})
                  </span>
                </p>
                <h3 className="mt-1.5 text-[1.5rem] font-bold">
                  {project.title}
                </h3>
                <p className="text-slate mt-2 max-w-lg">
                  {project.description}
                </p>
              </div>
              <div className="lg:self-center">
                <Flow steps={project.flow} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
