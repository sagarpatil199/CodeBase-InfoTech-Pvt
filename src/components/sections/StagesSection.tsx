import { TechLogo } from "@/components/TechIcon";
import { featuredCourse } from "@/data/courses";
import { stageAnchor } from "@/data/navigation";
import { learningStages } from "@/data/technologies";
import { SectionHead } from "./PageIntro";

/**
 * The five learning stages as a numbered sequence. They are taught in this
 * order, so the numbering carries meaning.
 */
export function StagesSection({
  id = "journey",
  showHead = true,
}: {
  id?: string;
  showHead?: boolean;
}) {
  return (
    <section id={id} className="band bg-surface border-line border-y">
      <div className="wrap grid gap-12 lg:grid-cols-[0.85fr_1.4fr] lg:gap-20">
        {showHead ? (
          <SectionHead
            kicker={`The ${featuredCourse.duration.toLowerCase()} programme`}
            title="Five stages, in the order software is built."
            lede="Each stage builds on the one before it. You start with what users see and finish with the data behind the whole system."
            className="lg:sticky lg:top-28 lg:self-start"
          />
        ) : (
          <h2 className="sr-only">The five stages</h2>
        )}

        <ol className={showHead ? "" : "lg:col-span-2"}>
          {learningStages.map((stage) => (
            <li
              key={stage.number}
              id={stageAnchor(stage.number)}
              className="border-line grid scroll-mt-28 grid-cols-[3.5rem_1fr] gap-x-5 border-t py-8 first:border-t-0 first:pt-0 sm:grid-cols-[5rem_1fr]"
            >
              <span
                className="font-display text-cobalt text-[2.6rem] leading-none font-bold tracking-[-0.05em] sm:text-[3.4rem]"
                aria-hidden="true"
              >
                {stage.number}
              </span>
              <div>
                <h3 className="text-[1.6rem] font-bold">
                  <span className="sr-only">Stage {stage.number}: </span>
                  {stage.title}
                </h3>
                <p className="text-slate mt-2 max-w-xl">{stage.summary}</p>
                <ul
                  className="mt-4 flex flex-wrap gap-2"
                  aria-label={`Technologies in ${stage.title}`}
                >
                  {stage.technologies.map((tech) => (
                    <li key={tech} className="chip">
                      <TechLogo name={tech} className="size-4" />
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
