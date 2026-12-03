"use client";

import NeighborhoodDetailPage from "./NeighborhoodDetailPage";
import type { NeighborhoodGuide } from "@/src/data/neighborhood-guides";

// Server-rendered on purpose: the neighborhood copy and building links must be in the HTML.
export default function NeighborhoodDetailWrapper({
  slug,
  initialProjects,
  guide,
}: {
  slug: string;
  initialProjects?: any[];
  guide?: NeighborhoodGuide;
}) {
  return <NeighborhoodDetailPage slug={slug} initialProjects={initialProjects} guide={guide} />;
}
