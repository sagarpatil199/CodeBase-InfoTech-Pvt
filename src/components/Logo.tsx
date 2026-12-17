import Link from "next/link";
import { company } from "@/data/company";
import { routes } from "@/data/navigation";

/** The </> mark on its own. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="#0F1E45" />
      <path
        d="M14.5 13 8 20l6.5 7M25.5 13 32 20l-6.5 7"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.2 10.5l-4.4 19"
        fill="none"
        stroke="#FFB627"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Brand logo: mark plus wordmark. `tone="light"` for dark backgrounds. */
export function Logo({
  tone = "dark",
  onNavigate,
}: {
  tone?: "dark" | "light";
  onNavigate?: () => void;
}) {
  return (
    <Link
      href={routes.home}
      onClick={onNavigate}
      className="inline-flex items-center gap-2.5 rounded-lg"
      aria-label={`${company.brandName} home`}
    >
      <LogoMark
        className={`size-9 shrink-0 ${tone === "light" ? "rounded-[10px] ring-1 ring-white/30" : ""}`}
      />
      <span
        className={`font-display text-[1.15rem] font-bold tracking-[-0.03em] ${tone === "light" ? "text-white" : "text-ink"}`}
      >
        CodeBase{" "}
        <span
          className={
            tone === "light"
              ? "font-medium text-white/70"
              : "text-slate font-medium"
          }
        >
          Infotech
        </span>
      </span>
    </Link>
  );
}
