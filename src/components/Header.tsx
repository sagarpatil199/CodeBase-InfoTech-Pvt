"use client";

import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav, routes } from "@/data/navigation";
import { Logo } from "./Logo";

const isActive = (pathname: string, href: string) => {
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  return href === "/" ? path === "/" : path.startsWith(href);
};

const navItems = [
  { label: "Home", href: routes.home },
  ...mainNav,
  { label: "Contact", href: routes.contact },
];

/** Menu on the left, logo in the centre, enquiry button on the right. */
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
      className={`bg-cream/95 sticky top-0 z-50 backdrop-blur transition-shadow ${
        scrolled || open ? "shadow-[0_1px_0_#E4E1D8]" : ""
      }`}
    >
      <div className="wrap grid h-[4.5rem] grid-cols-[1fr_auto_1fr] items-center gap-3">
        <button
          type="button"
          className="font-display -ml-2 inline-flex min-h-11 items-center gap-2 justify-self-start rounded px-2 text-sm font-semibold"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
          <span className="hidden sm:inline">{open ? "Close" : "Menu"}</span>
          <span className="sr-only sm:hidden">
            {open ? "Close menu" : "Open menu"}
          </span>
        </button>

        <Logo onNavigate={close} />

        <Link
          href={routes.enroll}
          className="btn btn-line btn-sm justify-self-end"
        >
          <span className="hidden sm:inline">Enquire now</span>
          <span className="sm:hidden">Enquire</span>
        </Link>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="site-menu"
            aria-label="Main"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-line bg-cream absolute inset-x-0 top-full border-b shadow-[0_24px_40px_-24px_rgb(20_22_31/.35)]"
          >
            <ul className="wrap grid gap-x-10 py-6 sm:grid-cols-2 lg:grid-cols-4">
              {navItems.map((item, i) => {
                const active = isActive(pathname, item.href);
                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * i }}
                  >
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={`font-display hover:text-marigold flex min-h-12 items-center text-lg font-semibold tracking-[-0.02em] transition-colors ${
                        active ? "text-marigold" : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
