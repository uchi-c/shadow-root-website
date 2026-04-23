import type { Metadata } from "next";
import { Section } from "@/components/section";
import { pageMetadata } from "@/lib/metadata";
import { pageByPath, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = pageMetadata(pageByPath("/privacy"));

export default function PrivacyPage() {
  return (
    <>
      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-trust">
            Privacy notice
          </p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-ivory md:text-6xl">
            Public website privacy notice.
          </h1>
          <p className="mt-6 text-lg leading-8 text-steel">
            This notice explains how Shadow Root Security Technologies handles information submitted
            through the public website during Phase 1 launch activity.
          </p>
        </div>
      </section>
      <Section title="How inquiry information is handled.">
        <div className="mx-auto grid max-w-4xl gap-8 text-sm leading-7 text-steel">
          <p>
            The website may collect contact details, organization names, and inquiry messages when
            visitors submit the contact form or use listed contact channels. This information is used
            to respond to pilot, partnership, advisory, and institutional modernization discussions.
          </p>
          <p>
            Contact form submissions are processed through Formspree using the configured endpoint.
            Shadow Root does not use the public website to collect payment data, sensitive case
            records, or internal platform data during Phase 1.
          </p>
          <p>
            Basic analytics may be used to understand page visits and improve launch communication.
            Analytics should be configured to support product learning without collecting unnecessary
            personal information.
          </p>
          <p>
            To request an update or deletion of inquiry information, contact {siteConfig.contact.email}.
          </p>
        </div>
      </Section>
    </>
  );
}
