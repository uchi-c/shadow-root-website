import Link from "next/link";
import { siteConfig, safeExternalHref } from "@/lib/site-config";

const footerLinks = [
  { label: "LinkedIn", href: siteConfig.links.linkedin },
  { label: "Company profile", href: siteConfig.links.companyProfile },
  { label: "Roadshow profile", href: siteConfig.links.roadshowDeck },
  { label: "Privacy notice", href: "/privacy" }
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#05080B]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
        <div>
          <p className="text-lg font-semibold text-ivory">{siteConfig.companyName}</p>
          <p className="mt-4 max-w-xl text-sm leading-6 text-steel">
            {siteConfig.supportLine}
          </p>
          <p className="mt-5 text-sm text-steel">{siteConfig.location}</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-trust">
            Pages
          </p>
          <div className="mt-4 grid gap-3">
            {siteConfig.nav.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-steel hover:text-ivory">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-trust">
            Public links
          </p>
          <div className="mt-4 grid gap-3">
            {footerLinks.map((item) => (
              <a
                key={item.label}
                href={safeExternalHref(item.href)}
                className="text-sm text-steel hover:text-ivory"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-steel">
        (c) {new Date().getFullYear()} {siteConfig.companyName}. Phase 1 public website.
      </div>
    </footer>
  );
}
