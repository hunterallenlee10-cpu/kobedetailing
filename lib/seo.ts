import type { Metadata } from "next";
import { business, services } from "./business";
import { isLive, siteUrl, type RoutePath } from "./site";

type Page = { title: string; description: string; crumb?: string; service?: "interior" | "exterior" };

export const pages: Record<RoutePath, Page> = {
  "/": {
    title: "Car Detailing in Lexington Park, MD | Kobe's Details",
    description:
      "Drop-off car detailing in Lexington Park, MD. Interior, exterior and full details starting at $125. Rated 5.0 on Google. Text Kobe to book your time.",
  },
  "/interior-detailing": {
    title: "Interior Detailing in Lexington Park, MD | Kobe's Details",
    description:
      "Interior car detailing in Lexington Park, MD. Vacuum, dash and console wipe down, clean windows and pet hair help, starting at $125. Text Kobe to book.",
    crumb: "Interior detailing",
    service: "interior",
  },
  "/exterior-detailing": {
    title: "Exterior Detailing in Lexington Park, MD | Kobe's Details",
    description:
      "Exterior car detailing in Lexington Park, MD. Hand it over dirty, get it back with clean paint, wheels and glass, starting at $125. Text Kobe to book.",
    crumb: "Exterior detailing",
    service: "exterior",
  },
  "/contact": {
    title: "Book Car Detailing in Lexington Park, MD | Kobe's Details",
    description:
      "Book a detail with Kobe in Lexington Park, MD. Tell him what you drive and what bugs you, then send it as a text. Drop-off by appointment, from $125.",
    crumb: "Contact",
  },
};

export const absolute = (path: string) => (path === "/" ? siteUrl : `${siteUrl}${path}`);

const preview = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Clean enough to sign. The name Kobe's Details brushed by hand into fresh car carpet.",
};

export function pageMetadata(path: RoutePath): Metadata {
  const { title, description } = pages[path];
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: { index: isLive, follow: isLive },
    openGraph: { type: "website", siteName: business.name, locale: "en_US", url: path, title, description, images: [preview] },
    twitter: { card: "summary_large_image", title, description, images: [preview] },
  };
}

/** Structured data for one page. Town only: no street, map point, hours or ratings. */
export function structuredData(path: RoutePath) {
  const page = pages[path];
  const id = `${siteUrl}/#business`;
  const areaServed = [
    ...business.areaServed.map((name) => ({ "@type": "City", name: `${name}, ${business.state}` })),
    { "@type": "AdministrativeArea", name: `${business.county}, ${business.state}` },
  ];
  const graph: object[] = [
    {
      "@type": "AutoWash",
      "@id": id,
      name: business.name,
      alternateName: business.googleName,
      url: siteUrl,
      telephone: business.phone.e164,
      logo: absolute("/images/ui/kobes-details-logo.png"),
      image: absolute("/og-image.png"),
      priceRange: `From ${business.startingPrice}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: business.town,
        addressRegion: business.state,
        addressCountry: "US",
      },
      areaServed,
      sameAs: [business.links.instagram, business.links.tiktok],
    },
  ];
  if (page.service) {
    const service = services[page.service];
    graph.push({
      "@type": "Service",
      "@id": `${absolute(path)}#service`,
      name: service.name,
      serviceType: page.crumb,
      description: page.description,
      url: absolute(path),
      provider: { "@id": id },
      areaServed,
      offers: {
        "@type": "Offer",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice: Number(business.startingPrice.replace("$", "")),
          priceCurrency: "USD",
        },
      },
    });
  }
  if (page.crumb) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
        { "@type": "ListItem", position: 2, name: page.crumb, item: absolute(path) },
      ],
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
