import type { Metadata } from "next";
import { InfoGrid } from "@/components/info-grid";
import { Section } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";
import { pageByPath } from "@/lib/site-config";

export const metadata: Metadata = pageMetadata(pageByPath("/about"));

const principles = [
  {
    title: "Institution-first delivery",
    body: "We design around mandate, governance, operating constraints, and the people who carry the workflow every day."
  },
  {
    title: "Security by design",
    body: "Access, accountability, data boundaries, and resilience are considered from the beginning of modernization work."
  },
  {
    title: "Practical modernization",
    body: "We favor clear adoption paths, maintainable architecture, and pilots that can mature into dependable systems."
  }
];

export default function AboutPage() {
  return (
    <>
      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-trust">About Shadow Root</p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ivory md:text-6xl">
            A secure systems company for institutions that need trust to scale.
          </h1>
          <p className="mt-6 text-lg leading-8 text-steel">
            Shadow Root Security Technologies is a Zambia-based company focused on digital trust,
            secure systems, workflow intelligence, and institutional resilience. We support
            organizations that need modernization to strengthen governance rather than bypass it.
          </p>
        </div>
      </section>
      <Section eyebrow="Principles" title="How we approach public-facing Phase 1 work.">
        <InfoGrid items={principles} />
      </Section>
    </>
  );
}
