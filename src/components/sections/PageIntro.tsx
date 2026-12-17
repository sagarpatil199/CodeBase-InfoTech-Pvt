import type { ReactNode } from "react";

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
    <section className="grid-paper border-line border-b">
      <div className="wrap pt-16 pb-14 lg:pt-24 lg:pb-20">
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
