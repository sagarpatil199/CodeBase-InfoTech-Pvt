import { Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { company } from "@/data/company";
import { contact } from "@/data/contact";
import { footerNav, routes } from "@/data/navigation";
import { Logo } from "./Logo";

const linkClass =
  "text-[0.9375rem] text-white/70 transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="bg-ink mt-auto text-white">
      <div className="wrap grid gap-12 pt-16 pb-12 lg:grid-cols-[1.2fr_2.6fr]">
        <div>
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-[0.9375rem] text-white/70">
            {company.introduction}
          </p>
          <ul className="mt-6 flex flex-col gap-3 text-[0.9375rem]">
            <li className="flex items-start gap-3">
              <Mail
                className="text-marigold mt-1 size-4 shrink-0"
                aria-hidden="true"
              />
              <a
                href={`mailto:${contact.email.value}`}
                className="[overflow-wrap:anywhere] hover:underline"
              >
                <span className="sr-only">Email: </span>
                {contact.email.value}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin
                className="text-marigold mt-1 size-4 shrink-0"
                aria-hidden="true"
              />
              <span>
                <span className="sr-only">Location: </span>
                {contact.location}
              </span>
            </li>
          </ul>
          <Link href={routes.enroll} className="btn btn-on-dark btn-sm mt-7">
            Enquire now
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="font-sans text-[0.9375rem] font-semibold tracking-normal text-white">
                {group.title}
              </h2>
              <ul className="mt-4 flex flex-col gap-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="border-t border-white/12">
        <div className="wrap flex flex-col gap-1.5 py-6 text-sm text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {company.legalName}. All rights
            reserved.
          </p>
          <p>CIN {company.cin}</p>
        </div>
      </div>
    </footer>
  );
}
