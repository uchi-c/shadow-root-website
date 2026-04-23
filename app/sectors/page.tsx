import type { Metadata } from "next";
import { InfoGrid } from "@/components/info-grid";
import { Section } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";
import { pageByPath } from "@/lib/site-config";

export const metadata: Metadata = pageMetadata(pageByPath("/sectors"));

const sectors = [
  {
    title: "Public institutions",
    body: "Workflow accountability, service visibility, records handling, and resilient digital operations."
  },
  {
    title: "Education and research",
    body: "Secure administrative workflows, student-service modernization, and governance-aware collaboration."
  },
  {
    title: "Healthcare and social services",
    body: "Controlled workflows, privacy-aware data handling, referral visibility, and operational coordination."
  },
  {
    title: "Financial and professional services",
    body: "Trust posture improvement, access control, operational risk reduction, and audit-ready processes."
  },
  {
    title: "NGOs and development partners",
    body: "Program workflows, reporting discipline, partner coordination, and secure field-to-office operations."
  },
  {
    title: "Growth companies",
    body: "Security-minded foundations for teams moving from informal operations toward mature systems."
  }
];

export default function SectorsPage() {
  return (
    <>
      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-trust">Sectors</p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ivory md:text-6xl">
            Built for institutions where trust and operating discipline matter.
          </h1>
          <p className="mt-6 text-lg leading-8 text-steel">
            Shadow Root is sector-aware without forcing one template across every organization.
            The common thread is secure modernization that strengthens institutional resilience.
          </p>
        </div>
      </section>
      <Section title="Initial sectors for public conversations and pilots.">
        <InfoGrid items={sectors} />
      </Section>
    </>
  );
}
