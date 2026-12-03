"use client";

import { useEffect, useState } from "react";
import { useInquiry } from "@/src/features/inquiry/components/inquiry-provider";

const buttonClass =
  "inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 border border-[#B38E36] text-[#B38E36] hover:bg-[#B38E36] hover:text-white transition-colors text-[12px] uppercase tracking-[0.2em] font-semibold self-start sm:self-auto rounded-[2px]";

/**
 * Shows the PDF link only after the visitor has sent the inquiry form, which feeds Follow Up Boss.
 * This is a form gate, not access control: the file URL is still public.
 */
export function FloorPlanDownload({ href, projectName }: { href: string; projectName: string }) {
  const { openInquiry, isSubmitted } = useInquiry();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (mounted && isSubmitted) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClass}>
        📄 Download Complete Floor Plans (PDF)
      </a>
    );
  }

  return (
    <button
      type="button"
      className={buttonClass}
      onClick={() =>
        openInquiry({
          context: `${projectName} Floor Plans`,
          projectName,
          buttonClicked: "Download Floor Plans",
        })
      }
    >
      📄 Get Complete Floor Plans (PDF)
    </button>
  );
}
