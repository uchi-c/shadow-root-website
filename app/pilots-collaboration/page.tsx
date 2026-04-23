import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { InfoGrid } from "@/components/info-grid";
import { Section } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";
import { pageByPath, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = pageMetadata(pageByPath("/pilots-collaboration"));

const pathways = [
  {
    title: "Discovery conversation",
    body: "Clarify institutional needs, operating constraints, and whether a pilot is the right next step."
  },
  {
    title: "Scoped pilot",
    body: "Define one workflow or trust problem, success criteria, data boundaries, stakeholders, and review cadence."
  },
  {
    title: "Strategic partnership",
    body: "Explore longer-term collaboration around secure modernization, institutional resilience, or URUU alignment."
  }
];

export default function PilotsPage() {
  return (
    <>
      <section className="grid-surface px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-trust">
            Pilots and collaboration
          </p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ivory md:text-6xl">
            A careful path from conversation to governed pilot.
          </h1>
          <p className="mt-6 text-lg leading-8 text-steel">
            Phase 1 collaboration is designed for roadshows, institutional introductions, incubator
            conversations, and pilot scoping. It keeps expectations clear while leaving room for
            URUU and service work to mature responsibly.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={siteConfig.links.pilotRequestForm} external>
              Start pilot request
            </ButtonLink>
            <ButtonLink href={siteConfig.links.roadshowDeck} variant="ghost" external>
              Roadshow deck
            </ButtonLink>
          </div>
        </div>
      </section>
      <Section eyebrow="Engagement pathways" title="Clear routes for organizations, partners, and ecosystem collaborators.">
        <InfoGrid items={pathways} />
      </Section>
    </>
  );
}
