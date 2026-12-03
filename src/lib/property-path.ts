/** Some buildings have a short landing-page URL. Link to it directly so no request goes through a redirect. */
const SHORT_PATHS: Record<string, string> = {
  "atma-miami-by-aman": "/atma",
  "faena-residences-miami": "/faena",
  "619-brickell-nobu-residences": "/619-brickell",
};

export function propertyPath(slug: string): string {
  return SHORT_PATHS[slug] ?? `/property/${slug}`;
}
