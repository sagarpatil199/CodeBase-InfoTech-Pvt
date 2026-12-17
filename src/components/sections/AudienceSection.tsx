import { Icon } from "@/components/Icon";
import { company, reasons } from "@/data/company";
import { SectionHead } from "./PageIntro";

/** Who the programme is for, and why learners choose CodeBase Infotech. */
export function AudienceSection() {
  return (
    <section className="band" aria-labelledby="audience-title">
      <div className="wrap grid gap-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHead
            id="audience-title"
            kicker="Who it's for"
            title="Wherever you're starting from."
          />
          <dl className="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {company.audience.map((item) => (
              <div key={item.title}>
                <dt className="font-display text-xl font-semibold tracking-[-0.015em]">
                  {item.title}
                </dt>
                <dd className="text-slate mt-1.5 text-[0.9375rem]">
                  {item.description}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <SectionHead
            kicker={`Why ${company.brandName}`}
            title="Practical by design, priced to be reachable."
          />
          <ul className="mt-10 grid gap-5">
            {reasons.map((reason) => (
              <li key={reason.title} className="flex gap-4">
                <span className="bg-cobalt-tint text-cobalt-deep grid size-10 shrink-0 place-items-center rounded-lg">
                  <Icon name={reason.icon} className="size-5" />
                </span>
                <div>
                  <h3 className="font-sans text-[1.0625rem] font-semibold tracking-normal">
                    {reason.title}
                  </h3>
                  <p className="text-slate text-[0.9375rem]">
                    {reason.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
