"use client";

import { Check, LoaderCircle, RotateCcw } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { TechLogo } from "@/components/TechIcon";
import { featuredCourse } from "@/data/courses";
import { learningStages } from "@/data/technologies";

const STEP_MS = 750;
const DONE = learningStages.length;

/**
 * The homepage's signature visual: the programme drawn as a software build
 * pipeline. On load, each stage runs and passes in order, and the build
 * outputs the programme's outcome. Reduced motion shows the finished build.
 */
export function BuildPipeline() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(-1);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const run = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    if (reduce) {
      setStep(DONE);
      return;
    }
    setStep(0);
    for (let i = 1; i <= DONE; i++)
      timers.current.push(setTimeout(() => setStep(i), 350 + i * STEP_MS));
  }, [reduce]);

  useEffect(() => {
    const start = setTimeout(run, 400);
    const pending = timers.current;
    return () => {
      clearTimeout(start);
      pending.forEach(clearTimeout);
    };
  }, [run]);

  const finished = step >= DONE;
  const outcome = featuredCourse.outcome
    .replace(/^Become an? /, "")
    .replace(/ in 1 Year\.?$/, "");

  return (
    <figure className="bg-ink relative overflow-hidden rounded-[1.25rem] text-white shadow-[0_40px_80px_-40px_rgb(15_30_69/0.7)]">
      <figcaption className="sr-only">
        The programme as a build pipeline:{" "}
        {learningStages.map((s) => s.title).join(", ")}, leading to:{" "}
        {featuredCourse.outcome}
      </figcaption>

      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5 sm:px-6">
        <p className="font-mono text-[0.8125rem] text-white/60">
          codebase / career-build
        </p>
        <p
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[0.8125rem] font-semibold ${
            finished ? "bg-pass/20 text-[#5BE3A9]" : "bg-white/10 text-white/80"
          }`}
          aria-hidden="true"
        >
          {finished ? (
            <Check className="size-3.5" strokeWidth={3} />
          ) : (
            <LoaderCircle className="size-3.5 animate-spin" />
          )}
          {finished ? "Passed" : "Running"}
        </p>
      </div>

      <ol className="px-3 py-3 sm:px-4" aria-hidden="true">
        {learningStages.map((stage, i) => {
          const state = i < step ? "done" : i === step ? "running" : "queued";
          return (
            <li
              key={stage.number}
              className={`grid grid-cols-[1.75rem_1fr_auto] items-center gap-3 rounded-xl px-2.5 py-3 transition-colors duration-300 sm:gap-4 ${
                state === "running" ? "bg-white/[0.06]" : ""
              }`}
            >
              <span
                className={`grid size-7 place-items-center rounded-full border transition-colors duration-300 ${
                  state === "done"
                    ? "border-pass bg-pass text-white"
                    : state === "running"
                      ? "border-marigold text-marigold"
                      : "border-white/20 text-white/30"
                }`}
              >
                {state === "done" ? (
                  <Check className="size-4" strokeWidth={3} />
                ) : state === "running" ? (
                  <LoaderCircle className="size-4 animate-spin" />
                ) : (
                  <span className="font-mono text-[0.6875rem]">
                    {stage.number}
                  </span>
                )}
              </span>

              <div className="min-w-0">
                <p
                  className={`font-display text-[1.05rem] font-semibold tracking-[-0.01em] transition-colors duration-300 ${
                    state === "queued" ? "text-white/45" : "text-white"
                  }`}
                >
                  <span className="sm:hidden">{stage.short}</span>
                  <span className="hidden sm:inline">{stage.title}</span>
                </p>
                <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full ${state === "done" ? "bg-pass" : "bg-marigold"}`}
                    style={{
                      width: state === "queued" ? "0%" : "100%",
                      transition:
                        state === "running"
                          ? `width ${STEP_MS}ms linear`
                          : "none",
                    }}
                  />
                </div>
              </div>

              <ul className="flex w-[6.5rem] items-center justify-end gap-1.5">
                {stage.technologies
                  .filter(
                    (t) => !["ASP.NET Core", "Web API", "MVC"].includes(t),
                  )
                  .map((tech) => (
                    <li
                      key={tech}
                      title={tech}
                      className={`grid size-8 place-items-center rounded-lg bg-white/[0.07] transition-opacity duration-300 ${
                        state === "queued" ? "opacity-35" : "opacity-100"
                      }`}
                    >
                      <TechLogo name={tech} onDark className="size-[1.05rem]" />
                    </li>
                  ))}
              </ul>
            </li>
          );
        })}
      </ol>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-4 sm:px-6">
        <div aria-hidden="true">
          <p className="font-mono text-[0.75rem] text-white/50">output</p>
          <p
            className={`font-display text-lg font-bold tracking-[-0.02em] transition-colors duration-500 sm:text-xl ${
              finished ? "text-marigold" : "text-white/25"
            }`}
          >
            {outcome}
          </p>
        </div>
        {!reduce && (
          <button
            type="button"
            onClick={run}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            <RotateCcw className="size-4" aria-hidden="true" />
            Run the build again
          </button>
        )}
      </div>
    </figure>
  );
}
