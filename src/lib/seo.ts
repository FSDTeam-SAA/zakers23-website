import { SITE_URL } from "./site-url";
import { CONTACT, OFFICE_ADDRESS, SITE_NAME, activeSocialLinks } from "./site-config";
import { propertyPath } from "./property-path";
import { Ht, getNeighborhoodSlug } from "@/src/data/neighborhoods";

export type Crumb = { name: string; path?: string };

const TITLE_LIMIT = 60;
const DESCRIPTION_LIMIT = 155;

/** Adds the brand only when the result still fits in a search-result title. */
export function pageTitle(base: string): string {
  const branded = `${base} | ${SITE_NAME}`;
  return branded.length <= TITLE_LIMIT ? branded : base;
}

/** Trims a description to the length Google shows, ending on a whole word. */
export function pageDescription(text: string): string {
  const clean = text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (clean.length <= DESCRIPTION_LIMIT) return clean;
  const cut = clean.slice(0, DESCRIPTION_LIMIT - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\-–—]+$/, "")}…`;
}

export const absoluteUrl = (pathOrUrl: string) =>
  /^https?:\/\//.test(pathOrUrl) ? pathOrUrl : `${SITE_URL}${pathOrUrl}`;

export function homeJsonLd() {
  const agentId = `${SITE_URL}/#agent`;
  const personId = `${SITE_URL}/#zachary`;
  const sameAs = activeSocialLinks().map((link) => link.url);
  const brokerage = CONTACT.brokerage;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "RealEstateAgent",
        "@id": agentId,
        name: SITE_NAME,
        alternateName: "MCS",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/images/logo.png`,
        image: `${SITE_URL}/images/anantara/aerial-helipad-day.webp`,
        telephone: CONTACT.phone,
        email: CONTACT.email,
        areaServed: ["Miami", "Miami Beach", "Brickell", "Bal Harbour", "Sunny Isles Beach", "Coconut Grove"],
        parentOrganization: { "@type": "RealEstateAgent", name: brokerage },
        founder: { "@id": personId },
        ...(sameAs.length ? { sameAs } : {}),
        ...(OFFICE_ADDRESS
          ? { address: { "@type": "PostalAddress", ...OFFICE_ADDRESS, addressCountry: "US" } }
          : {}),
      },
      {
        "@type": "Person",
        "@id": personId,
        name: CONTACT.agentName,
        jobTitle: "Global Real Estate Advisor",
        worksFor: { "@type": "Organization", name: brokerage },
        telephone: CONTACT.phone,
        image: `${SITE_URL}/images/zachary-akers.webp`,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        publisher: { "@id": agentId },
      },
    ],
  };
}

export function breadcrumbJsonLd(items: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.path ? { item: item.path === "/" ? `${SITE_URL}/` : absoluteUrl(item.path) } : {}),
    })),
  };
}

type SchemaProject = {
  slug: string;
  name: string;
  neighborhood: string;
  address?: string;
  description?: string;
  img?: string;
  isResale?: boolean;
};

export function propertyCrumbs(project: SchemaProject): Crumb[] {
  const hoodSlug = getNeighborhoodSlug(project.neighborhood);
  const hood = Ht[hoodSlug];
  return [
    { name: "Home", path: "/" },
    ...(hood ? [{ name: hood.name, path: `/neighborhood/${hoodSlug}` }] : []),
    { name: project.name },
  ];
}

/** Splits "1111 Brickell Bay Drive, Miami, FL 33131" into schema.org address parts. */
function postalAddress(address: string) {
  const match = address.match(/^(.*),\s*([^,]+),\s*([A-Z]{2})\s*(\d{5})(?:-\d{4})?$/);
  return {
    "@type": "PostalAddress",
    ...(match
      ? { streetAddress: match[1], addressLocality: match[2], addressRegion: match[3], postalCode: match[4] }
      : { streetAddress: address }),
    addressCountry: "US",
  };
}

export function propertyJsonLd(project: SchemaProject) {
  const url = absoluteUrl(propertyPath(project.slug));
  const hood = Ht[getNeighborhoodSlug(project.neighborhood)];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        // A single resale home is not an apartment complex.
        "@type": project.isResale ? "Residence" : "ApartmentComplex",
        "@id": `${url}#building`,
        name: project.name,
        ...(project.description ? { description: pageDescription(project.description) } : {}),
        url,
        ...(project.img ? { image: absoluteUrl(project.img) } : {}),
        ...(project.address ? { address: postalAddress(project.address) } : {}),
        containedInPlace: { "@type": "Place", name: `${hood?.name ?? project.neighborhood}, Miami` },
      },
      breadcrumbJsonLd(propertyCrumbs(project)),
    ],
  };
}
