import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { pageMetadata } from "@/lib/metadata";
import { serviceCatalog } from "@/lib/service-catalog";
import { pageByPath, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = pageMetadata(pageByPath("/contact"));

export default function ContactPage() {
  const formEndpoint = siteConfig.forms.contactEndpoint;
  const formReady = formEndpoint.length > 0;

  return (
    <section className="px-5 py-20 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-trust">Contact</p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ivory md:text-6xl">
            Start a focused conversation.
          </h1>
          <p className="mt-6 text-lg leading-8 text-steel">
            Use this page for partnership discussions, pilot scoping, secure systems advisory, and
            institutional modernization conversations.
          </p>
          <div className="mt-8 grid gap-3 text-sm text-steel">
            <p>Email: {siteConfig.contact.email}</p>
            <p>Phone: {siteConfig.contact.phone}</p>
            <p>Location: {siteConfig.location}</p>
          </div>
        </div>
        <div className="rounded-md border border-white/10 bg-panel/80 p-6 shadow-soft-ring">
          <h2 className="text-2xl font-semibold text-ivory">Phase 1 contact intake</h2>
          <p className="mt-3 text-sm leading-6 text-steel">
            This form uses Formspree for lightweight Phase 1 lead capture. It is suitable for pilot
            requests, partnership discussions, and focused secure systems inquiries.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <ButtonLink href={siteConfig.links.calendarBooking} external>
              Book a meeting
            </ButtonLink>
            <ButtonLink href={siteConfig.links.partnershipForm} variant="secondary" external>
              Partnership form
            </ButtonLink>
            <ButtonLink href={siteConfig.contact.whatsapp} variant="ghost" external>
              WhatsApp
            </ButtonLink>
            <ButtonLink href={siteConfig.links.bookDemo} variant="ghost" external>
              Book demo
            </ButtonLink>
          </div>
          <form
            className="mt-8 grid gap-4"
            action={formReady ? formEndpoint : undefined}
            method="post"
            aria-label="Contact form"
          >
            <input type="hidden" name="source" value="shadow-root-phase-1-website" />
            <input
              type="hidden"
              name="_subject"
              value="New Shadow Root website inquiry"
            />
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />
            <input
              name="name"
              className="min-h-12 rounded-md border border-line bg-ink px-4 text-sm text-ivory outline-none placeholder:text-steel focus:border-trust"
              placeholder="Name"
              required
              disabled={!formReady}
            />
            <input
              name="email"
              type="email"
              className="min-h-12 rounded-md border border-line bg-ink px-4 text-sm text-ivory outline-none placeholder:text-steel focus:border-trust"
              placeholder="Work email"
              required
              disabled={!formReady}
            />
            <input
              name="organization"
              className="min-h-12 rounded-md border border-line bg-ink px-4 text-sm text-ivory outline-none placeholder:text-steel focus:border-trust"
              placeholder="Organization"
              disabled={!formReady}
            />
            <select
              name="requested_service"
              className="min-h-12 rounded-md border border-line bg-ink px-4 text-sm text-ivory outline-none focus:border-trust disabled:cursor-not-allowed disabled:text-steel"
              defaultValue=""
              required
              disabled={!formReady}
            >
              <option value="" disabled>
                Request this service
              </option>
              {serviceCatalog.map((service) => (
                <option key={service.title} value={`${service.title} - ${service.price}`}>
                  {service.title} ({service.price})
                </option>
              ))}
              <option value="Partnership / pilot discussion">Partnership / pilot discussion</option>
              <option value="Not sure yet">Not sure yet</option>
            </select>
            <textarea
              name="message"
              className="min-h-32 rounded-md border border-line bg-ink px-4 py-3 text-sm text-ivory outline-none placeholder:text-steel focus:border-trust"
              placeholder="Institutional need or pilot idea"
              required
              disabled={!formReady}
            />
            <button
              className="min-h-12 rounded-md border border-trust/60 bg-trust px-5 py-3 text-sm font-semibold text-ink transition enabled:hover:bg-trust/90 disabled:cursor-not-allowed disabled:border-line disabled:bg-white/5 disabled:text-steel"
              type="submit"
              disabled={!formReady}
            >
              Submit inquiry
            </button>
            <p className="text-xs leading-5 text-steel">
              {formReady
                ? "Submissions are sent through the configured Formspree endpoint."
                : "Form fields stay disabled until a verified form endpoint is configured."}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
