import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { InfoGrid } from "@/components/info-grid";
import { Section } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";
import { pageByPath, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = pageMetadata(pageByPath("/uruu"));

const platformAreas = [
  {
    title: "Workflow intelligence",
    body: "Support for structured institutional workflows where context, accountability, and decision paths matter."
  },
  {
    title: "Governance visibility",
    body: "A direction for dashboards, audit trails, and role-aware views that help leaders understand operational movement."
  },
  {
    title: "Secure collaboration",
    body: "A platform path for controlled collaboration across teams, partners, and institutional boundaries."
  }
];

const maturityAreas = [
  {
    title: "Available now",
    body: "Strategic platform direction, pilot scoping, workflow discovery, governance mapping, and secure architecture planning."
  },
  {
    title: "Being validated",
    body: "Priority institutional workflows, role models, reporting needs, operational controls, and practical adoption patterns."
  },
  {
    title: "Not overclaimed",
    body: "URUU is not presented as a finished enterprise case management suite in Phase 1. It is a focused direction for governed pilots."
  }
];

export default function UruuPage() {
  return (
    <>
      <section className="grid-surface px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-trust">
            Flagship platform direction
          </p>
          <h1 className="mt-5 text-5xl font-semibold tracking-tight text-ivory md:text-7xl">URUU</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-steel">
            URUU is the flagship platform direction under Shadow Root. In Phase 1, it is presented as
            a strategic platform path for secure, governance-aware workflow intelligence rather than a
            fully mature enterprise system.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={siteConfig.links.uruuDemo} external>
              View URUU direction
            </ButtonLink>
            <ButtonLink href="/pilots-collaboration" variant="ghost">
              Discuss pilot fit
            </ButtonLink>
          </div>
        </div>
      </section>
      <Section eyebrow="Platform path" title="Designed for controlled growth from pilot to institutional operating layer.">
        <InfoGrid items={platformAreas} />
      </Section>
      <Section eyebrow="Maturity clarity" title="URUU is pilot-ready in direction, not over-positioned as a finished enterprise system.">
        <InfoGrid items={maturityAreas} />
      </Section>
    </>
  );
}
