import { notFound } from "next/navigation";
import { JsonLd } from "@/src/components/JsonLd";
import NeighborhoodDetailWrapper from "@/src/features/Neighborhood/components/NeighborhoodDetailWrapper";
import { Ht, getNeighborhoodNames } from "@/src/data/neighborhoods";
import { neighborhoodGuides } from "@/src/data/neighborhood-guides";
import { propertyPath } from "@/src/lib/property-path";
import { toPublicProject } from "@/src/lib/public-project";
import { absoluteUrl, breadcrumbJsonLd, pageDescription } from "@/src/lib/seo";
import { getPreconstructionProjects } from "@/src/lib/server/idx-properties";

export const revalidate = 3600;

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return Object.keys(Ht).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const data = Ht[slug];
  if (!data) notFound();
  const description = pageDescription(data.seo.description);
  return {
    title: data.seo.title,
    description,
    alternates: { canonical: `/neighborhood/${slug}` },
    openGraph: { title: data.seo.title, description, url: `/neighborhood/${slug}` },
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const data = Ht[slug];
  if (!data) notFound();

  const names = getNeighborhoodNames(slug);
  const properties = getPreconstructionProjects()
    .filter((project) => names.includes(project.neighborhood))
    .map(toPublicProject);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            ...(properties.length
              ? [{
                  "@type": "ItemList",
                  name: data.headline,
                  itemListElement: properties.map((project, index) => ({
                    "@type": "ListItem",
                    position: index + 1,
                    url: absoluteUrl(propertyPath(project.slug)),
                  })),
                }]
              : []),
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Neighborhoods", path: "/neighborhood" },
              { name: data.name },
            ]),
          ],
        }}
      />
      <NeighborhoodDetailWrapper slug={slug} initialProjects={properties} guide={neighborhoodGuides[slug]} />
    </>
  );
}
