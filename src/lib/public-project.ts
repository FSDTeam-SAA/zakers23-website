/**
 * Removes values that must only be released after an inquiry before a property
 * record is sent to the browser. The floor-plan PDF is served by /api/floor-plan.
 */
export function toPublicProject<T extends object>(project: T): T & { hasFloorPlanPdf: boolean } {
  const { floorPlanPdf, ...rest } = project as T & { floorPlanPdf?: string };
  return { ...(rest as T), hasFloorPlanPdf: Boolean(floorPlanPdf) };
}
