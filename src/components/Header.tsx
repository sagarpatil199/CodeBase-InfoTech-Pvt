"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav, routes } from "@/data/navigation";
import { Logo } from "./Logo";

const isActive = (pathname: string, href: string) => {
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return href === "/" ? path === "/" : path.startsWith(href);
};

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-colors ${
        scrolled || open ? "border-line" : "border-transparent"
      }`}
    >
      <div className="wrap flex h-[4.25rem] items-center justify-between gap-4">
        <Logo onNavigate={close} />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative block px-3 py-2 text-[0.9375rem] font-medium transition-colors ${
                      active ? "text-ink" : "text-slate hover:text-ink"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span
                        className="bg-cobalt absolute inset-x-3 -bottom-[0.95rem] h-0.5"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={routes.enroll}
            className="btn btn-primary btn-sm hidden sm:inline-flex"
          >
            Enquire now
          </Link>
          <button
            type="button"
            className="text-ink hover:bg-paper grid size-11 place-items-center rounded-lg lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <X className="size-6" aria-hidden="true" />
            ) : (
              <Menu className="size-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="border-line border-t bg-white lg:hidden"
        >
          <ul className="wrap grid py-3">
            {[{ label: "Home", href: routes.home }, ...mainNav].map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className={`font-display flex min-h-12 items-center border-l-2 pl-4 text-lg font-semibold ${
                      active
                        ? "border-cobalt text-ink"
                        : "text-slate border-transparent"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="mt-3 sm:hidden">
              <Link
                href={routes.enroll}
                onClick={close}
                className="btn btn-primary w-full"
              >
                Enquire now
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
