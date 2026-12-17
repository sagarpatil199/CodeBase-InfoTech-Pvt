"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { careerNote } from "@/data/careers";
import { company } from "@/data/company";
import { contact } from "@/data/contact";
import { featuredCourse, formatFee } from "@/data/courses";
import { learningStages } from "@/data/technologies";
import { Doodle, SquiggleArrow } from "./Decor";

const faqs = [
  {
    q: "Who is this programme for?",
    a: "Students, fresh graduates, working professionals and career switchers: anyone who wants a career in software development or data engineering.",
  },
  {
    q: "What will I learn?",
    a: `Five stages, in order: ${learningStages
      .map((s) => `${s.title} (${s.technologies.join(", ")})`)
      .join("; ")}. Every stage is learned by building real-time projects.`,
  },
  {
    q: "How much does it cost, and how do I pay?",
    a: `The fee is ${formatFee(featuredCourse.fee)} for the full ${featuredCourse.duration.toLowerCase()} programme. ${featuredCourse.paymentSummary} Options: ${featuredCourse.paymentOptions.join(", ").toLowerCase()}.`,
  },
  {
    q: "How long is the programme?",
    a: `${featuredCourse.duration}. ${featuredCourse.outcome}`,
  },
  {
    q: "Do you guarantee a job?",
    a: `No. ${careerNote} What the programme gives you is practical, job-oriented training and real-time projects across the whole stack.`,
  },
  {
    q: "Where are you, and how do I enquire?",
    a: `We are in ${company.location.display}. Email ${contact.email.value} or use the enquiry form on our contact page, and we will reply by email.`,
  },
];

/** Numbered FAQ accordion. One answer is open at a time. */
export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section
      className="bg-surface band relative overflow-hidden"
      aria-labelledby="faq-title"
    >
      <Doodle className="top-20 -left-2 hidden h-72 lg:block" />
      <SquiggleArrow
        kind="spring"
        className="right-[12%] bottom-6 hidden h-24 lg:block"
      />
      <div className="wrap">
        <h2 id="faq-title" className="h2 text-center">
          FAQs
        </h2>
        <ul className="mx-auto mt-10 grid max-w-2xl gap-3">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            const n = String(i + 1).padStart(2, "0");
            return (
              <li
                key={item.q}
                className={`border-line rounded-md border bg-white transition-shadow ${
                  isOpen ? "shadow-[0_14px_30px_-22px_rgb(20_22_31/.4)]" : ""
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center gap-4 px-4 py-4 text-left sm:px-5"
                  >
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full font-sans text-xs font-semibold transition-colors ${
                        isOpen
                          ? "bg-marigold/15 text-marigold"
                          : "bg-paper text-slate"
                      }`}
                    >
                      {n}
                    </span>
                    <span className="flex-1 font-sans text-[0.9875rem] font-semibold tracking-normal">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`size-5 shrink-0 transition-transform duration-300 ${isOpen ? "-rotate-90" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-a-${i}`}
                      role="region"
                      aria-labelledby={`faq-q-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="text-slate px-4 pb-5 pl-16 text-[0.9375rem] sm:px-5 sm:pl-[4.25rem]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
