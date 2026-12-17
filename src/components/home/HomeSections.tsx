import {
  ClipboardList,
  Code2,
  CircleCheckBig,
  Crosshair,
  HandCoins,
  Map,
} from "lucide-react";
import Link from "next/link";
import { featuredCourse, formatFee } from "@/data/courses";
import { routes } from "@/data/navigation";
import { Blob, Rise, Sparkle, SquiggleArrow, Waves } from "./Decor";
import { HeroScene } from "./HeroScene";

/** Hero: centred headline, one line of context, the illustrated scene. */
export function HomeHero() {
  return (
    <section className="bg-cream relative overflow-hidden">
      <Blob
        color="#FF6B1A"
        pattern="stripes"
        className="top-24 -left-16 hidden h-56 w-36 md:block"
      />
      <Blob
        color="#0B52E0"
        pattern="sparkles"
        className="-right-14 bottom-[-3rem] hidden h-48 w-48 md:block lg:h-64 lg:w-56"
      />
      <Sparkle className="top-[44%] left-[5%] hidden md:block" size={40} />
      <Sparkle
        className="top-[50%] left-[9%] hidden md:block"
        size={18}
        delay={0.8}
      />
      <Waves className="top-6 right-4 hidden w-16 xl:block" />

      <div className="wrap relative pt-14 text-center lg:pt-20">
        <h1 className="mx-auto max-w-4xl text-[clamp(2rem,1.2rem+2.9vw,3.35rem)] font-bold tracking-[-0.045em]">
          Learn the <span className="swoosh">tech skills</span> companies hire
          for
          <br />
          <em className="font-bold">– by building, not memorising</em>
        </h1>
        <p className="lede mx-auto mt-6">
          A one-year, project-led programme in React.js, .NET, SQL databases,
          Azure Cloud and Databricks. One clear fee of{" "}
          {formatFee(featuredCourse.fee)}, payable in parts.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href={routes.enroll} className="btn btn-primary">
            Enquire now
          </Link>
          <Link href={routes.course} className="btn btn-line">
            View the programme
          </Link>
        </div>

        <HeroScene className="relative mx-auto mt-10 -mb-[3px] h-auto w-full max-w-4xl" />
      </div>
    </section>
  );
}

const steps = [
  {
    icon: ClipboardList,
    text: "Send an enquiry and get the programme details, fee and payment options by email.",
  },
  {
    icon: Code2,
    text: "Learn the five stages in order, building a real-time project with every technology.",
  },
  {
    icon: CircleCheckBig,
    text: "Finish with full stack and data engineering skills, and projects that show them.",
  },
];

/** Three steps from enquiry to skills, in staggered cards. */
export function StepsSection() {
  return (
    <section className="band relative">
      <div className="wrap">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <h2 className="text-[clamp(2.2rem,1.4rem+3vw,3.6rem)] leading-[1.02] font-light tracking-[-0.04em]">
            You focus on
            <br />
            <span className="swoosh font-bold">your career</span>
          </h2>
          <div className="lg:pl-16">
            <h3 className="text-2xl font-bold">
              we&apos;ll handle the roadmap
            </h3>
            <p className="text-slate mt-2">
              Why piece together random tutorials and short courses? CodeBase
              Infotech gives you one structured path, from your first frontend
              screen to data engineering, for one clear fee.
            </p>
          </div>
        </div>

        <ol className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => (
            <li key={step.text} className={i === 1 ? "md:mt-6" : ""}>
              <Rise
                delay={i * 0.12}
                className="soft-card h-full px-7 py-9 text-center"
              >
                <span className="sr-only">Step {i + 1}: </span>
                <step.icon
                  className="mx-auto size-9"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <p className="text-slate mt-5 text-[0.9375rem]">{step.text}</p>
              </Rise>
            </li>
          ))}
        </ol>
      </div>
      <SquiggleArrow
        kind="curl"
        className="right-[12%] -bottom-6 hidden h-20 lg:block"
      />
    </section>
  );
}

const features = [
  {
    icon: HandCoins,
    title: "Affordable and flexible",
    text: `${formatFee(featuredCourse.fee)} covers the full one-year programme, all five stages. Pay fully or partially, and complete payment within 12 months with an EMI-friendly structure.`,
  },
  {
    icon: Crosshair,
    title: "Laser-focused on practice",
    text: "Hands-on, job-oriented learning from the first stage. You learn every technology by building with it on real-time projects, guided by experienced mentors.",
  },
  {
    icon: Map,
    title: "Complete clarity",
    text: "Five stages in a fixed order: frontend, backend, databases, cloud and data engineering. You always know what you're learning, why, and what comes next.",
  },
];

/** The light-blue "why us" band. */
export function LaunchpadSection() {
  return (
    <section className="bg-cobalt-tint band relative">
      <Blob
        color="#29A7E1"
        pattern="dots"
        className="-top-10 -left-16 hidden h-40 w-36 md:block"
      />
      <Blob
        color="#FF6B1A"
        pattern="speckle"
        className="-right-12 bottom-[-4rem] hidden h-52 w-40 md:block"
      />
      <div className="wrap relative">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <h2 className="h2">
            CodeBase is <span className="swoosh">YOUR</span>
            <br />
            launchpad into tech!
          </h2>
          <p className="text-slate lg:pl-16">
            Learning to code alone is slow and confusing. We give you a
            complete, structured stack, experienced mentors and real-time
            projects, for one fixed fee you can pay in parts.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
          {features.map((f, i) => (
            <li key={f.title} className={i === 1 ? "md:mt-8" : ""}>
              <Rise delay={i * 0.12} className="soft-card h-full p-8">
                <f.icon
                  className="ml-auto size-10"
                  strokeWidth={1.4}
                  aria-hidden="true"
                />
                <h3 className="mt-4 text-xl font-bold">{f.title}</h3>
                <p className="text-slate mt-2 text-[0.9375rem]">{f.text}</p>
              </Rise>
            </li>
          ))}
        </ul>
      </div>
      <SquiggleArrow
        kind="zig"
        className="-bottom-12 left-1/2 h-24 -translate-x-1/2"
      />
    </section>
  );
}
