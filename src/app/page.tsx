import { HomePage } from "@/src/features/Home/components/home-page";
import { getIdxProperties } from "@/src/lib/server/idx-properties";
import { JsonLd } from "@/src/components/JsonLd";
import { homeJsonLd } from "@/src/lib/seo";
import { toPublicProject } from "@/src/lib/public-project";

export const revalidate = 3600; // Hourly automatic revalidation from BeachesMLS & Miami AOR

export default async function Page() {
  const properties = await getIdxProperties();
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <HomePage initialProjects={properties.map(toPublicProject)} />
    </>
  );
}
