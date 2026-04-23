import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-md border border-trust/40 bg-trust/10 text-sm font-black text-trust">
            SR
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-semibold text-ivory">
              {siteConfig.shortName}
            </span>
            <span className="block text-xs text-steel">Security Technologies</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-steel transition hover:bg-white/5 hover:text-ivory"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="hidden rounded-md border border-trust/40 px-4 py-2 text-sm font-semibold text-ivory transition hover:bg-trust/10 sm:inline-flex"
        >
          Start a discussion
        </Link>
      </div>
      <nav
        className="scrollbar-none flex gap-1 overflow-x-auto border-t border-white/10 px-5 py-2 lg:hidden"
        aria-label="Mobile navigation"
      >
        {siteConfig.nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-steel"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
