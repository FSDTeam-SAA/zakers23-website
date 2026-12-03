/** Buildings that have their own short landing-page URL instead of /property/<slug>. */
const LANDING_PATHS: Record<string, string> = {
  "atma-miami-by-aman": "/atma",
  "faena-residences-miami": "/faena",
  "619-brickell-nobu-residences": "/619-brickell",
};

/** The canonical, non-redirecting path for a property. Use it for every internal link. */
export function propertyPath(slug: string): string {
  return LANDING_PATHS[slug] ?? `/property/${slug}`;
}
