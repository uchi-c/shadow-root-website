import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { InfoGrid } from "@/components/info-grid";
import { Section } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";
import { pageByPath } from "@/lib/site-config";
import { pricingNotes, serviceCatalog } from "@/lib/service-catalog";

export const metadata: Metadata = pageMetadata(pageByPath("/services"));

const services = [
  {
    title: "Secure systems advisory",
    body: "Architecture reviews, control mapping, digital trust posture checks, and modernization guidance."
  },
  {
    title: "Secure web development",
    body: "Public websites, microsites, and launch pages built with secure defaults, clean metadata, analytics readiness, and deployment discipline."
  },
  {
    title: "Graphic design and launch identity",
    body: "Roadshow visuals, social graphics, presentation assets, and credible visual systems for institutional communication."
  },
  {
    title: "Workflow modernization",
    body: "Process mapping, workflow redesign, role-aware access models, and implementation planning."
  },
  {
    title: "Pilot architecture",
    body: "Focused pilot scopes, success measures, governance boundaries, and rollout planning for institutional teams."
  },
  {
    title: "Platform strategy",
    body: "Strategic support for institutions evaluating secure workflow platforms and operating models."
  },
  {
    title: "Data and access governance",
    body: "Practical patterns for permissions, record handling, auditability, and information stewardship."
  },
  {
    title: "Resilience planning",
    body: "Support for continuity, operational risk reduction, and maintainable technology decision-making."
  }
];

export default function ServicesPage() {
  return (
    <>
      <section className="grid-surface px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-trust">Services</p>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ivory md:text-6xl">
              Practical delivery for secure modernization.
            </h1>
            <p className="mt-6 text-lg leading-8 text-steel">
              Phase 1 services are clear and commercially useful: secure web development, graphic
              design, launch identity, advisory, pilot support, and platform direction without
              overextending into backend-heavy case management delivery.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact">Request a quote</ButtonLink>
              <ButtonLink href="/roadshow" variant="ghost">
                View profile
              </ButtonLink>
            </div>
          </div>
          <div className="rounded-md border border-white/10 bg-panel/80 p-6 shadow-soft-ring">
            <div className="service-map">
              <div className="service-map__node service-map__node--primary">Trust</div>
              <div className="service-map__node">Web</div>
              <div className="service-map__node">Design</div>
              <div className="service-map__node">Security</div>
              <div className="service-map__node">Workflow</div>
              <div className="service-map__node">Launch</div>
            </div>
          </div>
        </div>
      </section>
      <Section title="Where Shadow Root can support institutions now.">
        <InfoGrid items={services} />
      </Section>
      <Section eyebrow="Starting prices" title="Simple launch packages with security and credibility built in.">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {serviceCatalog.map((item) => (
            <article
              key={item.title}
              className="flex min-h-full flex-col rounded-md border border-white/10 bg-white/[0.03] p-6 shadow-soft-ring"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
                {item.price}
              </p>
              <h3 className="mt-4 text-xl font-semibold text-ivory">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-steel">{item.body}</p>
              <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-5 text-steel">
                {item.detail}
              </p>
            </article>
          ))}
        </div>
        <div className="mt-8 rounded-md border border-copper/30 bg-copper/10 p-5">
          <p className="text-sm font-semibold text-ivory">Pricing notes</p>
          <div className="mt-3 grid gap-2">
            {pricingNotes.map((note) => (
              <p key={note} className="text-sm leading-6 text-steel">
                {note}
              </p>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
