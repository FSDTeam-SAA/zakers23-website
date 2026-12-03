import NeighborhoodListPage from "@/src/features/Neighborhood/components/NeighborhoodListPage";
import { toPublicProject } from "@/src/lib/public-project";
import { getPreconstructionProjects } from "@/src/lib/server/idx-properties";

export const metadata = {
  title: "Miami Neighborhoods | Pre-Construction Condo Guides",
  description:
    "Compare 14 Miami neighborhoods, from Brickell to Bal Harbour: lifestyle, price levels, schools and the new condo buildings in each.",
  alternates: { canonical: "/neighborhood" },
  openGraph: { url: "/neighborhood" },
};

export default function Page() {
  return <NeighborhoodListPage initialProjects={getPreconstructionProjects().map(toPublicProject)} />;
}
