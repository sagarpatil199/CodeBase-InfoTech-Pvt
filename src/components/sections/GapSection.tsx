import { Check, Minus } from "lucide-react";
import { company, story } from "@/data/company";

/** The story's turning point: the gap between a degree and a first job. */
export function GapSection() {
  return (
    <section className="band" aria-labelledby="gap-title">
      <div className="wrap grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <h2 id="gap-title" className="h2">
            {story.gapTitle}
          </h2>
          {story.gapBody.map((para) => (
            <p key={para.slice(0, 20)} className="lede mt-6">
              {para}
            </p>
          ))}
        </div>

        <div className="grid gap-4 self-end sm:grid-cols-2 lg:grid-cols-1">
          <div className="border-line rounded-2xl border bg-white/60 p-6">
            <h3 className="text-slate font-sans text-base font-semibold">
              What a degree usually gives you
            </h3>
            <ul className="mt-4 grid gap-3">
              {story.gapContrast.before.map((item) => (
                <li key={item} className="text-slate flex gap-3">
                  <Minus
                    className="mt-1 size-4 shrink-0 opacity-60"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="border-ink bg-surface rounded-2xl border-2 p-6">
            <h3 className="font-sans text-base font-semibold">
              What you leave {company.brandName} with
            </h3>
            <ul className="mt-4 grid gap-3">
              {story.gapContrast.after.map((item) => (
                <li key={item} className="flex gap-3 font-medium">
                  <Check
                    className="text-pass mt-1 size-4 shrink-0"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
