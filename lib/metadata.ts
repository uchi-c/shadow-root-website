import type { Metadata } from "next";
import { isPlaceholder, PageMeta, siteConfig, siteUrl } from "@/lib/site-config";

export function pageMetadata(page: PageMeta): Metadata {
  const baseUrl = siteUrl();
  const url = new URL(page.path, baseUrl);
  const ogImage = isPlaceholder(siteConfig.meta.ogImage) ? "/og-image.png" : siteConfig.meta.ogImage;
  const twitterHandle = isPlaceholder(siteConfig.meta.twitterHandle)
    ? undefined
    : siteConfig.meta.twitterHandle;
  const title =
    page.path === "/"
      ? page.title
      : `${page.title} | ${siteConfig.shortName}`;

  return {
    title,
    description: page.description,
    alternates: {
      canonical: url.toString()
    },
    openGraph: {
      title,
      description: page.description,
      url: url.toString(),
      siteName: siteConfig.companyName,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${siteConfig.companyName} social preview`
        }
      ],
      locale: "en_ZM",
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      site: twitterHandle,
      title,
      description: page.description,
      images: [ogImage]
    }
  };
}

export function findPage(path: string) {
  const match = siteConfig.nav.find((item) => item.href === path);
  return match;
}
