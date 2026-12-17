import { Mail, MapPin, Phone } from "lucide-react";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/EnquiryForm";
import { contact } from "@/data/contact";

/**
 * Contact details and the enquiry form. The phone number stays hidden while
 * src/data/contact.ts marks it as a demo placeholder.
 */
export function ContactSection() {
  return (
    <section className="band">
      <div className="wrap grid items-start gap-12 lg:grid-cols-[0.9fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28">
          <h2 className="h3 font-sans tracking-normal">Reach us directly</h2>
          <ul className="mt-6 grid gap-6">
            <li className="flex gap-4">
              <span className="bg-cobalt-tint text-cobalt-deep grid size-11 shrink-0 place-items-center rounded-lg">
                <Mail className="size-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-slate text-sm">Email</p>
                <a
                  href={`mailto:${contact.email.value}`}
                  className="text-link [overflow-wrap:anywhere]"
                >
                  {contact.email.value}
                </a>
              </div>
            </li>
            {!contact.phone.isDemo && (
              <li className="flex gap-4">
                <span className="bg-cobalt-tint text-cobalt-deep grid size-11 shrink-0 place-items-center rounded-lg">
                  <Phone className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-slate text-sm">Phone</p>
                  <a
                    href={`tel:${contact.phone.value.replace(/\s/g, "")}`}
                    className="text-link"
                  >
                    {contact.phone.value}
                  </a>
                </div>
              </li>
            )}
            <li className="flex gap-4">
              <span className="bg-cobalt-tint text-cobalt-deep grid size-11 shrink-0 place-items-center rounded-lg">
                <MapPin className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-slate text-sm">Location</p>
                <p className="font-semibold">{contact.location}</p>
                {contact.mapUrl && (
                  <a
                    href={contact.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link text-sm"
                  >
                    Open in Google Maps
                  </a>
                )}
              </div>
            </li>
          </ul>

          <div className="border-line mt-10 border-t pt-6">
            <h3 className="font-sans text-base font-semibold tracking-normal">
              Good things to ask us
            </h3>
            <ul className="text-slate mt-3 grid list-disc gap-1.5 pl-5 text-[0.9375rem]">
              <li>How the five stages are scheduled</li>
              <li>How partial payment works for you</li>
              <li>Whether the programme suits your background</li>
            </ul>
          </div>
        </div>

        <div
          id="enquiry"
          className="border-line bg-surface scroll-mt-24 rounded-[1.25rem] border p-6 sm:p-9"
        >
          <h2 className="text-[1.75rem] font-bold">Send an enquiry</h2>
          <p className="text-slate mt-2 mb-7">
            Fill this in and your email app will open with the message ready to
            send.
          </p>
          <Suspense fallback={null}>
            <EnquiryForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
