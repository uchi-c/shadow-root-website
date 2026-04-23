export const siteConfig = {
  companyName: "Shadow Root Security Technologies",
  shortName: "Shadow Root",
  flagshipPlatform: "URUU",
  tagline: "Building digital trust for modern institutions.",
  supportLine:
    "Secure systems, workflow intelligence, and governance-aware modernization for institutions that need resilience without unnecessary complexity.",
  location: "Lusaka, Zambia",
  domains: {
    primary: process.env.NEXT_PUBLIC_SITE_URL ?? "https://shadow-root-security.vercel.app",
    vercelDeployment: "https://shadow-root-security.vercel.app",
    custom: process.env.NEXT_PUBLIC_CUSTOM_DOMAIN ?? ""
  },
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@shadowrootsecurity.tech",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "Phone to be published",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_URL ?? ""
  },
  links: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_LINK ?? "",
    github: process.env.NEXT_PUBLIC_GITHUB_LINK ?? "",
    bookDemo: "/contact",
    roadshowDeck: "/roadshow",
    uruuDemo: "/uruu",
    companyProfile: "/roadshow",
    pilotRequestForm: "/contact",
    partnershipForm: "/contact",
    calendarBooking: "/contact"
  },
  meta: {
    ogImage: "/og-image.png",
    twitterHandle: process.env.NEXT_PUBLIC_TWITTER_HANDLE ?? ""
  },
  forms: {
    contactEndpoint:
      process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT ?? "https://formspree.io/f/mlgaoqrj"
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "URUU", href: "/uruu" },
    { label: "Services", href: "/services" },
    { label: "Sectors", href: "/sectors" },
    { label: "Pilots", href: "/pilots-collaboration" },
    { label: "Roadshow", href: "/roadshow" },
    { label: "Contact", href: "/contact" }
  ]
};

export const isPlaceholder = (value: string) =>
  value.length === 0 || (value.startsWith("[") && value.endsWith("]"));

export const safeExternalHref = (value: string) => (isPlaceholder(value) ? "#" : value);

export const siteUrl = () => {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const configuredUrl = siteConfig.domains.primary;
  const fallbackUrl = siteConfig.domains.vercelDeployment;

  if (envUrl && !isPlaceholder(envUrl)) return envUrl;
  if (!isPlaceholder(configuredUrl)) return configuredUrl;
  if (!isPlaceholder(fallbackUrl)) return fallbackUrl;
  return "https://shadow-root-security.vercel.app";
};

export type PageMeta = {
  title: string;
  description: string;
  path: string;
};

export const pages: PageMeta[] = [
  {
    title: "Shadow Root Security Technologies",
    description:
      "A Zambia-based digital trust and secure systems company building workflow intelligence and governance-aware modernization for resilient institutions.",
    path: "/"
  },
  {
    title: "About Shadow Root",
    description:
      "Learn how Shadow Root Security Technologies supports digital trust, secure systems, and institutional resilience from Zambia.",
    path: "/about"
  },
  {
    title: "URUU | Flagship Platform Direction",
    description:
      "URUU is Shadow Root's flagship platform direction for secure, governance-aware workflow intelligence across institutional operations.",
    path: "/uruu"
  },
  {
    title: "Services | Secure Modernization",
    description:
      "Secure web development, graphic design, launch identity, advisory, and workflow modernization services for practical institutional digital trust.",
    path: "/services"
  },
  {
    title: "Sectors | Institutional Digital Trust",
    description:
      "Shadow Root works with institutions across public service, education, healthcare, finance, NGOs, and growth companies.",
    path: "/sectors"
  },
  {
    title: "Pilots and Collaboration",
    description:
      "Explore pilot, roadshow, and partnership pathways with Shadow Root Security Technologies and the URUU platform direction.",
    path: "/pilots-collaboration"
  },
  {
    title: "Roadshow Profile",
    description:
      "A concise public profile for roadshow, incubator, partner, and institutional conversations with Shadow Root Security Technologies.",
    path: "/roadshow"
  },
  {
    title: "Contact Shadow Root",
    description:
    "Contact Shadow Root Security Technologies for pilots, partnerships, secure systems advisory, and institutional modernization discussions.",
    path: "/contact"
  },
  {
    title: "Privacy Notice",
    description:
      "Privacy notice for Shadow Root Security Technologies public website contact and collaboration inquiries.",
    path: "/privacy"
  }
];

export function pageByPath(path: string) {
  const page = pages.find((item) => item.path === path);

  if (!page) {
    throw new Error(`Missing page metadata for ${path}`);
  }

  return page;
}
