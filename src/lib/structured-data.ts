import { getNeighborhoodSlug, Ht } from "@/src/data/neighborhoods";
import { propertyPath } from "@/src/lib/property-path";
import { SITE_URL } from "@/src/lib/site-url";
import { SOCIAL_LINKS } from "@/src/lib/social-links";

const AGENT_ID = `${SITE_URL}/#agent`;
const PERSON_ID = `${SITE_URL}/#zachary`;
const BROKERAGE = "ONE Sotheby's International Realty";
const PHONE = "+1-305-343-5371";

export const absoluteUrl = (path: string) =>
  /^https?:\/\//.test(path) ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export function siteGraph() {
  const sameAs = SOCIAL_LINKS.map((link) => link.href);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "RealEstateAgent",
        "@id": AGENT_ID,
        name: "The Miami Condo Source",
        alternateName: "MCS",
        url: `${SITE_URL}/`,
        logo: absoluteUrl("/images/MCS_Stacked_LightBackground.png"),
        image: absoluteUrl("/images/anantara/anantara-miami-resort-residences-aerial.webp"),
        telephone: PHONE,
        email: "Zakers@onesothebysrealty.com",
        areaServed: Object.values(Ht).map((hood) => hood.name),
        parentOrganization: { "@type": "RealEstateAgent", name: BROKERAGE },
        founder: { "@id": PERSON_ID },
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Zachary Akers",
        jobTitle: "Global Real Estate Advisor",
        worksFor: { "@type": "Organization", name: BROKERAGE },
        telephone: PHONE,
        image: absoluteUrl("/images/zachary-akers.webp"),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "The Miami Condo Source",
        publisher: { "@id": AGENT_ID },
      },
    ],
  };
}

type BuildingInput = {
  slug: string;
  name: string;
  neighborhood: string;
  description?: string;
  address?: string;
  img?: string;
  isResale?: boolean;
  propertyType?: string;
};

/** Splits "1111 Brickell Bay Drive, Miami, FL 33131". Returns the whole string when the shape differs. */
function postalAddress(address: string) {
  const match = address.match(/^(.+),\s*([^,]+),\s*([A-Z]{2})\s+(\d{5})(?:-\d{4})?$/);
  if (!match) return address;
  const [, streetAddress, addressLocality, addressRegion, postalCode] = match;
  return { "@type": "PostalAddress", streetAddress, addressLocality, addressRegion, postalCode, addressCountry: "US" };
}

export function breadcrumbItems(project: Pick<BuildingInput, "name" | "neighborhood">) {
  const hoodSlug = getNeighborhoodSlug(project.neighborhood);
  const hood = Ht[hoodSlug];
  return [
    { name: "Home", path: "/" },
    ...(hood ? [{ name: hood.name, path: `/neighborhood/${hoodSlug}` }] : []),
    { name: project.name, path: undefined as string | undefined },
  ];
}

export function propertyGraph(project: BuildingInput) {
  const url = absoluteUrl(propertyPath(project.slug));
  const isResale = Boolean(project.isResale || project.propertyType === "resale");
  const description = project.description?.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        // A resale listing is a single home, not a whole building.
        "@type": isResale ? "Residence" : "ApartmentComplex",
        "@id": `${url}#building`,
        name: project.name,
        url,
        ...(description ? { description } : {}),
        ...(project.img ? { image: absoluteUrl(project.img) } : {}),
        ...(project.address ? { address: postalAddress(project.address) } : {}),
        containedInPlace: { "@type": "Place", name: `${project.neighborhood}, Miami` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbItems(project).map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          ...(item.path ? { item: absoluteUrl(item.path) } : {}),
        })),
      },
    ],
  };
}

export function neighborhoodList(name: string, slugs: string[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: slugs.map((slug, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: absoluteUrl(propertyPath(slug)),
    })),
  };
}
