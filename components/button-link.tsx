import Link from "next/link";
import { ReactNode } from "react";
import { safeExternalHref } from "@/lib/site-config";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
};

const styles = {
  primary:
    "border-trust/60 bg-trust px-5 py-3 text-ink hover:bg-trust/90",
  secondary:
    "border-copper/50 bg-copper/10 px-5 py-3 text-ivory hover:border-copper hover:bg-copper/20",
  ghost:
    "border-line bg-white/0 px-5 py-3 text-ivory hover:border-trust/50 hover:bg-white/5"
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false
}: ButtonLinkProps) {
  const className = `inline-flex min-h-12 items-center justify-center rounded-md border text-sm font-semibold transition ${styles[variant]}`;

  if (external) {
    const safeHref = safeExternalHref(href);
    const opensNewTab = safeHref !== "#" && !safeHref.startsWith("/");
    return (
      <a
        href={safeHref}
        className={className}
        target={opensNewTab ? "_blank" : undefined}
        rel={opensNewTab ? "noreferrer" : undefined}
        aria-disabled={safeHref === "#" ? true : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
