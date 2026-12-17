import Link from "next/link";
import { contact } from "@/data/contact";
import { routes } from "@/data/navigation";

/** Closing call to action before the footer. */
export function EnquiryBand({
  heading = "Your first stage starts with a conversation.",
  text = "Ask about the programme, the fee or how payment works. We reply by email.",
  label = "Enquire about admission",
  href = routes.enroll,
}: {
  heading?: string;
  text?: string;
  label?: string;
  href?: string;
}) {
  return (
    <section
      className="bg-cobalt text-white"
      aria-labelledby="enquiry-band-title"
    >
      <div className="wrap flex flex-col gap-8 py-16 lg:flex-row lg:items-end lg:justify-between lg:py-20">
        <div>
          <h2
            id="enquiry-band-title"
            className="max-w-2xl text-[clamp(2rem,1.4rem+2.4vw,3.2rem)] font-bold"
          >
            {heading}
          </h2>
          <p className="mt-4 max-w-xl text-lg text-white/85">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href={href}
            className="btn text-ink hover:bg-cobalt-tint bg-white"
          >
            {label}
          </Link>
          <a href={`mailto:${contact.email.value}`} className="btn btn-on-dark">
            Email us directly
          </a>
        </div>
      </div>
    </section>
  );
}
