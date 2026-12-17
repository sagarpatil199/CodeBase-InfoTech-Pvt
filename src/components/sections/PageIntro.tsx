import type { ReactNode } from "react";
import { Blob, Sparkle, Waves } from "@/components/home/Decor";

/** The opening block of an inner page: where you are, the page title, one line. */
export function PageIntro({
  kicker,
  title,
  lede,
  children,
}: {
  kicker: string;
  title: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="grid-paper border-line relative overflow-hidden border-b">
      <Blob
        color="#0B52E0"
        pattern="sparkles"
        className="-right-16 -bottom-16 hidden h-48 w-44 md:block"
      />
      <Blob
        color="#FF6B1A"
        pattern="stripes"
        className="top-10 right-[14%] hidden h-24 w-16 lg:block"
      />
      <Sparkle className="top-[38%] right-[24%] hidden lg:block" size={34} />
      <Waves className="top-6 right-6 hidden w-16 xl:block" />
      <div className="wrap relative pt-16 pb-14 lg:pt-24 lg:pb-20">
        <p className="kicker">{kicker}</p>
        <h1 className="display max-w-4xl">{title}</h1>
        {lede && <p className="lede mt-6">{lede}</p>}
        {children}
      </div>
    </section>
  );
}

/** A section heading block: optional context line, h2 and lede. */
export function SectionHead({
  kicker,
  title,
  lede,
  id,
  className = "",
}: {
  kicker?: string;
  title: ReactNode;
  lede?: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      {kicker && <p className="kicker">{kicker}</p>}
      <h2 id={id} className="h2 max-w-3xl">
        {title}
      </h2>
      {lede && <p className="lede mt-5">{lede}</p>}
    </div>
  );
}
