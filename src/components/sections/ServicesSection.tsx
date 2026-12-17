import { Check } from "lucide-react";
import Link from "next/link";
import { TechLogo } from "@/components/TechIcon";
import { routes } from "@/data/navigation";
import { publishedServices, servicesIntro } from "@/data/services";
import { allTechnologies } from "@/data/technologies";
import { SectionHead } from "./PageIntro";

/**
 * Software development, the company's secondary business. Only services
 * marked "verified" in src/data/services.ts are listed individually.
 */
export function ServicesSection({ showHead = true }: { showHead?: boolean }) {
  const tech = Array.from(new Set(allTechnologies));
  return (
    <section
      className="band"
      aria-labelledby={showHead ? "services-title" : undefined}
    >
      <div className="wrap">
        <div className="bg-cobalt-tint grid gap-12 rounded-[1.25rem] p-7 sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:p-14">
          <div>
            {showHead && (
              <SectionHead
                id="services-title"
                kicker="For businesses"
                title={servicesIntro.heading}
                lede={servicesIntro.body}
              />
            )}

            {publishedServices.length > 0 && (
              <ul className="mt-8 grid gap-5 sm:grid-cols-2">
                {publishedServices.map((service) => (
                  <li key={service.title}>
                    <h3 className="h3">{service.title}</h3>
                    <p className="text-slate mt-1 text-[0.9375rem]">
                      {service.description}
                    </p>
                  </li>
                ))}
              </ul>
            )}

            <p className="mt-8 font-semibold">
              To start a conversation, tell us:
            </p>
            <ul className="mt-3 grid gap-2">
              {servicesIntro.enquiryChecklist.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check
                    className="text-cobalt-deep mt-1 size-4 shrink-0"
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href={routes.discussProject}
              className="btn btn-ink btn-block-mobile mt-8"
            >
              Discuss your project
            </Link>
          </div>

          <div className="lg:self-center">
            <p className="text-slate text-sm">The stack we build with</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {tech.map((name) => (
                <li key={name} className="chip border-transparent py-1.5">
                  <TechLogo name={name} className="size-4" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
