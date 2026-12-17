import Link from "next/link";
import { careerJourney, careerNote, careerPaths } from "@/data/careers";
import { routes, stageAnchor } from "@/data/navigation";
import { learningStages } from "@/data/technologies";
import { SectionHead } from "./PageIntro";

const stageFor = (number: string) =>
  learningStages.find((s) => s.number === number);

/** Where the programme leads: the four-step path and three career directions. */
export function CareersSection({
  showHead = true,
  showJourney = true,
}: {
  showHead?: boolean;
  showJourney?: boolean;
}) {
  return (
    <section
      className="band bg-surface border-line border-y"
      aria-labelledby={showHead ? "careers-title" : undefined}
    >
      <div className="wrap">
        {showHead && (
          <SectionHead
            id="careers-title"
            kicker="Where it leads"
            title="Three careers the programme prepares you for."
            lede="Each direction draws on specific stages of the programme. Here is which skills feed which role."
          />
        )}

        <ul className={`grid gap-5 md:grid-cols-3 ${showHead ? "mt-12" : ""}`}>
          {careerPaths.map((path) => (
            <li
              key={path.title}
              className="border-line bg-paper flex flex-col rounded-2xl border p-7"
            >
              <h3 className="text-[1.5rem] font-bold">{path.title}</h3>
              <p className="text-slate mt-3 flex-1">{path.description}</p>
              <p className="text-slate mt-6 text-sm">Built in</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {path.stages.map((n) => {
                  const stage = stageFor(n);
                  if (!stage) return null;
                  return (
                    <li key={n}>
                      <Link
                        href={`${routes.technologies}#${stageAnchor(n)}`}
                        className="bg-cobalt-tint text-cobalt-deep hover:bg-cobalt inline-flex rounded-md px-2.5 py-1 text-sm font-semibold transition-colors hover:text-white"
                      >
                        Stage {n}: {stage.short}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>

        {showJourney && (
          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {careerJourney.map((step, i) => (
              <li key={step.title} className="relative">
                <div className="flex items-center gap-3" aria-hidden="true">
                  <span className="bg-ink grid size-8 place-items-center rounded-full text-sm font-semibold text-white">
                    {i + 1}
                  </span>
                  {i < careerJourney.length - 1 && (
                    <span className="bg-line hidden h-px flex-1 lg:block" />
                  )}
                </div>
                <h3 className="h3 mt-4">{step.title}</h3>
                <p className="text-slate mt-1.5 text-[0.9375rem]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        )}

        <p className="text-slate border-line mt-12 border-t pt-6 text-sm">
          {careerNote}
        </p>
      </div>
    </section>
  );
}
