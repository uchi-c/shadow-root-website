import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { InfoGrid } from "@/components/info-grid";
import { Section } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";
import { pageByPath, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = pageMetadata(pageByPath("/roadshow"));

const profilePoints = [
  {
    title: "Company position",
    body: "Shadow Root Security Technologies is a Zambia-based secure systems company focused on digital trust, workflow intelligence, and institutional resilience."
  },
  {
    title: "Flagship direction",
    body: "URUU is the strategic platform direction under Shadow Root, designed to mature through governed pilots and institutional validation."
  },
  {
    title: "Engagement model",
    body: "Phase 1 supports roadshow conversations, partner introductions, pilot scoping, secure systems advisory, and workflow modernization planning."
  }
];

const conversationFit = [
  "Institutions reviewing workflow accountability and access discipline",
  "Partners exploring secure modernization across public or regulated environments",
  "Incubators and ecosystem builders evaluating Africa-rooted institutional technology",
  "Organizations seeking practical pilots before committing to platform-scale delivery"
];

export default function RoadshowPage() {
  return (
    <>
      <section className="grid-surface px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-trust">
            Roadshow profile
          </p>
          <h1 className="mt-5 max-w-5xl text-4xl font-semibold tracking-tight text-ivory md:text-6xl">
            A concise company profile for institutional and partnership conversations.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-steel">
            This page is designed as a live, domain-ready company profile for roadshows,
            incubators, partner meetings, and institutional introductions. It can also be printed
            to PDF from the browser when a shareable profile document is needed.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact">Start a conversation</ButtonLink>
            <ButtonLink href="/uruu" variant="ghost">
              Review URUU direction
            </ButtonLink>
          </div>
        </div>
      </section>
      <Section eyebrow="Profile" title="The short version for serious first conversations.">
        <InfoGrid items={profilePoints} />
      </Section>
      <Section eyebrow="Fit" title="Where a Shadow Root conversation is most useful.">
        <div className="grid gap-4 md:grid-cols-2">
          {conversationFit.map((item) => (
            <div
              key={item}
              className="rounded-md border border-line bg-white/[0.03] p-5 text-sm font-medium leading-6 text-ivory"
            >
              {item}
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm leading-6 text-steel">
          Contact: {siteConfig.contact.email}. Location: {siteConfig.location}.
        </p>
      </Section>
    </>
  );
}
