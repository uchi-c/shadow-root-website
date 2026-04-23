import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { InfoGrid } from "@/components/info-grid";
import { Section } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";
import { pageByPath, siteConfig } from "@/lib/site-config";
import { serviceCatalog } from "@/lib/service-catalog";

export const metadata: Metadata = pageMetadata(pageByPath("/"));

const pillars = [
  {
    title: "Digital trust",
    body: "We help institutions make systems more accountable, legible, and dependable across critical workflows."
  },
  {
    title: "Secure systems",
    body: "Security is treated as operating discipline: access, data handling, auditability, and resilient architecture."
  },
  {
    title: "Workflow intelligence",
    body: "We modernize decision flows without losing institutional context, governance, or practical adoption paths."
  }
];

const outcomes = [
  "Governance-aware modernization roadmaps",
  "Secure workflow and platform architecture",
  "Pilot design for institutional use cases",
  "Digital trust posture reviews",
  "URUU strategic platform exploration",
  "Implementation support for resilient operations"
];

export default function Home() {
  return (
    <>
      <section className="grid-surface min-h-[calc(100vh-88px)] border-b border-white/10 px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-trust">
              Zambia-based secure systems company
            </p>
            <h1 className="mt-6 max-w-5xl text-5xl font-semibold tracking-tight text-ivory md:text-7xl">
              {siteConfig.tagline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-steel">
              {siteConfig.supportLine}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/pilots-collaboration">Explore pilots</ButtonLink>
              <ButtonLink href={siteConfig.links.companyProfile} variant="ghost" external>
                Company profile
              </ButtonLink>
            </div>
          </div>
          <div className="overflow-hidden rounded-md border border-white/10 bg-panel/80 shadow-soft-ring">
            <Image
              src="/hero-secure-systems.png"
              alt="Abstract secure institutional workflow architecture"
              width={1600}
              height={900}
              priority
              className="aspect-video w-full object-cover"
            />
            <div className="p-6">
            <div className="border-b border-white/10 pb-5">
              <p className="text-sm text-steel">Flagship platform direction</p>
              <h2 className="mt-2 text-4xl font-semibold text-ivory">{siteConfig.flagshipPlatform}</h2>
              <p className="mt-4 text-sm leading-6 text-steel">
                A strategic platform path for secure institutional workflows, built to respect governance,
                auditability, and implementation reality.
              </p>
            </div>
            <div className="mt-6 grid gap-3">
              {["Case-aware workflows", "Trust and access controls", "Operational visibility"].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-md border border-white/10 bg-white/[0.03] px-4 py-3"
                >
                  <span className="text-sm font-medium text-ivory">{item}</span>
                  <span className="h-2 w-2 rounded-full bg-trust" />
                </div>
              ))}
            </div>
            </div>
          </div>
        </div>
      </section>

      <Section eyebrow="Operating focus" title="Security, governance, and workflow design treated as one discipline.">
        <InfoGrid items={pillars} />
      </Section>

      <Section eyebrow="Phase 1 engagement" title="Built for roadshows, pilots, and institutional conversations.">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {outcomes.map((item) => (
            <div key={item} className="rounded-md border border-line bg-white/[0.03] p-5 text-sm font-medium text-ivory">
              {item}
            </div>
          ))}
        </div>
      </Section>
      <Section eyebrow="Launch services" title="Commercial services available now.">
        <div className="grid gap-4 md:grid-cols-3">
          {serviceCatalog.slice(0, 3).map((item) => (
            <article key={item.title} className="rounded-md border border-line bg-white/[0.03] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-copper">
                {item.price}
              </p>
              <h3 className="mt-3 text-lg font-semibold text-ivory">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-steel">{item.body}</p>
            </article>
          ))}
        </div>
        <div className="mt-8">
          <ButtonLink href="/services" variant="secondary">
            View services and pricing
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
