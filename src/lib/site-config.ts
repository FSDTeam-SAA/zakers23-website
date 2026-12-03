/**
 * Business details that appear in the footer, structured data and metadata.
 * Anything left empty is hidden on the site, so fill values in only once confirmed.
 */
export const SITE_NAME = "The Miami Condo Source";

export const CONTACT = {
  agentName: "Zachary Akers",
  brokerage: "ONE Sotheby's International Realty",
  phone: "+1-305-343-5371",
  email: "Zakers@onesothebysrealty.com",
};

/** Full profile URLs. Used for footer links and schema.org `sameAs`. */
export const SOCIAL_LINKS: Array<{ label: string; url: string }> = [
  { label: "Instagram", url: "" },
  { label: "LinkedIn", url: "" },
  { label: "YouTube", url: "" },
  { label: "ONE Sotheby's profile", url: "" },
];

export const activeSocialLinks = () => SOCIAL_LINKS.filter((link) => link.url.trim().length > 0);

/** Must match the Google Business Profile exactly. Set to null until an office address is chosen. */
export const OFFICE_ADDRESS: null | {
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
} = null;

/** Source lines shown under sales-volume claims, e.g. "Source: ... team record, as of ...". */
export const CLAIM_SOURCES = {
  advisorTrackRecord: "",
  projectSalesVolume: "",
};

/**
 * false: property pages are fully readable and only floor-plan downloads require an inquiry.
 * true: the whole property page is blurred behind the inquiry form until it is submitted.
 */
export const GATE_FULL_PROPERTY_PAGE = false;

/** `lastmod` used in the sitemap for editorial pages. Update when their content changes. */
export const CONTENT_UPDATED = "2026-11-30";
