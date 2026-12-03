import Link from "next/link";
import { propertyPath } from "@/src/lib/property-path";

/** Editorial extras a building record may carry in src/data/projects-detail. */
export type GuideSection = {
  title: string;
  paragraphs?: string[];
  table?: { columns: string[]; rows: string[][] };
  link?: { slug: string; label: string };
};

type GuideProject = {
  name: string;
  neighborhood: string;
  address?: string;
  developer?: string;
  architect?: string;
  interiorDesigner?: string;
  stories?: number | null;
  height?: number | string | null;
  units?: number | string | null;
  completion?: string;
  priceFrom?: string;
  pricePerSqft?: number | null;
  minBed?: number | null;
  maxBed?: number | null;
  minSqft?: number | null;
  maxSqft?: number | null;
  hoa?: string | null;
  depositStructure?: any;
  faq?: Array<{ question: string; answer: string }>;
  guideSections?: GuideSection[];
  advisorTake?: string;
};

/** Returns the value only when it says something a buyer can use. */
function known(value: unknown): string | null {
  const text = String(value ?? "").trim();
  return !text || /^(tbd|—|-|0|contact for details)$/i.test(text) ? null : text;
}

/** One price format across the guide: "From $1.8M". */
function priceLabel(value?: string): string | null {
  const text = known(value);
  if (!text) return null;
  const match = text.match(/^(?:from\s+)?(\$[\d,.]+\s?[KMB]?)\+?$/i);
  return match ? `From ${match[1]}` : text;
}

const range = (min?: number | null, max?: number | null) => {
  if (!min && !max) return null;
  const low = (min || max)!.toLocaleString("en-US");
  const high = (max || min)!.toLocaleString("en-US");
  return low === high ? low : `${low} to ${high}`;
};

function depositSummary(deposit: unknown): string | null {
  if (!Array.isArray(deposit)) return null;
  const steps = deposit
    .map((step: any) => {
      const share = step?.percentage ?? step?.percent ?? step?.value;
      const when = step?.milestone ?? step?.label;
      if (share === undefined || !when) return null;
      return `${typeof share === "number" ? `${share}%` : share}: ${when}`;
    })
    .filter(Boolean);
  return steps.length ? steps.join("; ") : null;
}

/** Answers come only from the building record. A question with no data is left out. */
function buildFaq(p: GuideProject) {
  const items: Array<{ question: string; answer: string }> = [];
  const add = (question: string, answer: string | false | null | undefined) => {
    if (answer) items.push({ question, answer });
  };
  const beds = range(p.minBed, p.maxBed);
  const sqft = range(p.minSqft, p.maxSqft);
  const price = priceLabel(p.priceFrom);
  const deposit = depositSummary(p.depositStructure);
  const completion = known(p.completion);

  add(`Where is ${p.name}?`, known(p.address) && `${p.name} is at ${p.address}, in ${p.neighborhood}.`);
  add(
    `Who is behind ${p.name}?`,
    [
      known(p.developer) && `Developer: ${p.developer}.`,
      known(p.architect) && `Architect: ${p.architect}.`,
      known(p.interiorDesigner) && `Interiors: ${p.interiorDesigner}.`,
    ]
      .filter(Boolean)
      .join(" "),
  );
  add(`When is ${p.name} scheduled for completion?`, completion && /\d{4}/.test(completion) && `Listed completion: ${completion}. Delivery dates can change.`);
  add(
    `How much do residences cost?`,
    price && /\$/.test(price)
      ? `Pricing: ${price}. Prices and availability change, so request the current price list.`
      : `Pricing has not been released. Register to receive it when it is available.`,
  );
  add(
    `What residence sizes are offered?`,
    [beds && `${beds} bedrooms.`, sqft && `About ${sqft} square feet.`].filter(Boolean).join(" "),
  );
  add(
    `What is the deposit schedule?`,
    deposit
      ? `${deposit}. Confirm the terms in the current contract package.`
      : `A deposit schedule has not been published. Request the current terms before reserving.`,
  );
  add(`Can I get floor plans?`, `Yes. Use the inquiry form on this page to request the latest floor plans and availability for ${p.name}.`);
  return items;
}

const eyebrow = "text-[12px] uppercase tracking-[0.3em] text-[#B38E36] font-semibold block mb-1";
const heading = "text-2xl md:text-3xl font-serif font-normal text-[#1c1f26] mb-4";

export function PropertyGuide({ project }: { project: GuideProject }) {
  const facts: Array<[string, string | null]> = [
    ["Address", known(project.address)],
    ["Developer", known(project.developer)],
    ["Architect", known(project.architect)],
    ["Interiors", known(project.interiorDesigner)],
    ["Floors", known(project.stories)],
    ["Height", typeof project.height === "number" ? `${project.height.toLocaleString("en-US")} ft` : known(project.height)],
    ["Residences", known(String(project.units ?? "").replace(/\s*residences$/i, ""))],
    ["Bedrooms", range(project.minBed, project.maxBed)],
    ["Living area", range(project.minSqft, project.maxSqft) && `${range(project.minSqft, project.maxSqft)} SF`],
    ["Delivery", known(project.completion)],
    ["Price", priceLabel(project.priceFrom)],
    ["Price per SF", project.pricePerSqft ? `$${project.pricePerSqft.toLocaleString("en-US")}` : null],
    ["HOA", known(project.hoa)],
  ];
  const faq = project.faq?.length ? project.faq : buildFaq(project);

  return (
    <div className="mb-14 space-y-12">
      <section aria-labelledby="quick-facts">
        <span className={eyebrow}>At a glance</span>
        <h2 id="quick-facts" className={heading}>
          {project.name} Quick Facts
        </h2>
        <dl className="grid grid-cols-1 gap-x-8 border-t border-[#ddd8cd] sm:grid-cols-2">
          {facts
            .filter(([, value]) => value)
            .map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 border-b border-[#ece7dc] py-3 text-sm">
                <dt className="text-[#6e7485]">{label}</dt>
                <dd className="m-0 text-right text-[#1c1f26]">{value}</dd>
              </div>
            ))}
        </dl>
      </section>

      {project.guideSections?.map((section) => (
        <section key={section.title}>
          <h2 className={heading}>{section.title}</h2>
          {section.paragraphs?.map((text) => (
            <p key={text} className="mb-4 text-[15px] leading-[1.75] text-[#535862]">
              {text}
            </p>
          ))}
          {section.table && (
            <div className="overflow-x-auto rounded-[4px] border border-[#e8e4db] bg-white">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#e8e4db] bg-[#fafaf8]">
                    {section.table.columns.map((column) => (
                      <th key={column} scope="col" className="px-4 py-3 font-semibold">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map(([label, ...cells]) => (
                    <tr key={label} className="border-b border-[#f0ece4] last:border-0">
                      <th scope="row" className="px-4 py-3 font-medium text-[#6e7485]">
                        {label}
                      </th>
                      {cells.map((cell, index) => (
                        <td key={index} className="px-4 py-3">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {section.link && (
            <Link href={propertyPath(section.link.slug)} className="mt-3 inline-block text-sm text-[#8d6731] underline">
              {section.link.label}
            </Link>
          )}
        </section>
      ))}

      {project.advisorTake && (
        <section>
          <h2 className={heading}>Zachary&apos;s Take</h2>
          <p className="text-[15px] leading-[1.75] text-[#535862]">{project.advisorTake}</p>
        </section>
      )}

      <section aria-labelledby="faq">
        <h2 id="faq" className={heading}>
          Frequently Asked Questions
        </h2>
        <div className="border-t border-[#ddd8cd]">
          {faq.map((item) => (
            <details key={item.question} className="border-b border-[#ece7dc] py-3">
              <summary className="cursor-pointer text-[15px] font-medium text-[#1c1f26]">{item.question}</summary>
              <p className="mt-2 text-[15px] leading-[1.7] text-[#535862]">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
