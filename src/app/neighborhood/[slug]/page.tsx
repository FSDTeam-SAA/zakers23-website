import { notFound } from "next/navigation";
import { JsonLd } from "@/src/components/JsonLd";
import { neighborhoodList } from "@/src/lib/structured-data";
import NeighborhoodDetailWrapper from "@/src/features/Neighborhood/components/NeighborhoodDetailWrapper";
import { Ht, getNeighborhoodNames } from "@/src/data/neighborhoods";
import { getPreconstructionProjects } from "@/src/lib/server/idx-properties";

export const revalidate = 3600;

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const data = Ht[slug];
  if (!data) {
    return {
      title: "Neighborhood Not Found | Miami New Development",
      description: "Explore Miami's best pre-construction condos and new developments.",
    };
  }
  return {
    title: data.seo.title,
    description: data.seo.description,
    alternates: { canonical: `/neighborhood/${slug}` },
    openGraph: { url: `/neighborhood/${slug}` },
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const properties = getPreconstructionProjects();
  const hood = Ht[slug];
  if (!hood) notFound();
  const names = getNeighborhoodNames(slug);
  const slugs = properties.filter((p) => names.includes(p.neighborhood)).map((p) => p.slug);

  return (
    <>
      {slugs.length > 0 && <JsonLd data={neighborhoodList(hood.headline, slugs)} />}
      <NeighborhoodDetailWrapper slug={slug} initialProjects={properties} />
    </>
  );
}
