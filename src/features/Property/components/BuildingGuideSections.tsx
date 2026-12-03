import Link from "next/link";
import type { BuildingGuide } from "@/src/data/building-guides";

type Faq = BuildingGuide["faq"];

export function BuildingGuideSections({ name, guide }: { name: string; guide: BuildingGuide }) {
  return (
    <section className="border-b border-[#ddd8cd] bg-white py-20 text-[#1c1f26]">
      <div className="mx-auto max-w-[800px] px-6">
        <span className="mb-2 block text-[12px] font-semibold uppercase tracking-[0.3em] text-[#B38E36]">Building guide</span>
        <h2 className="mb-8 font-serif text-3xl font-normal md:text-[40px]">{name}: quick facts</h2>
        <dl className="m-0 mb-14 border-t border-[#ddd8cd]">
          {guide.quickFacts.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-1 border-b border-[#ddd8cd] py-3 sm:flex-row sm:justify-between sm:gap-6">
              <dt className="text-sm text-[#7c8498]">{fact.label}</dt>
              <dd className="m-0 text-sm font-medium sm:text-right">{fact.value}</dd>
            </div>
          ))}
        </dl>

        {guide.sections.map((section) => (
          <div key={section.id} id={section.id} className="mb-12">
            <h2 className="mb-5 font-serif text-2xl font-normal md:text-3xl">{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mb-4 text-[16px] font-light leading-[1.8] text-[#535862]">{paragraph}</p>
            ))}
          </div>
        ))}

        <p className="m-0 mb-4 text-[13px] text-[#7c8498]">
          Last reviewed {guide.updated}. Pricing, plans, terms and dates are set by the developer and can change.
          Travel times are approximate.
        </p>
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {guide.related.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-sm text-[#9d7532] underline">{link.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function PropertyFaq({ name, faq }: { name: string; faq: Faq }) {
  return (
    <section className="border-b border-[#ddd8cd] bg-[#FAF8F3] py-20 text-[#1c1f26]" id="faq">
      <div className="mx-auto max-w-[800px] px-6">
        <h2 className="mb-8 font-serif text-3xl font-normal">{name}: frequently asked questions</h2>
        {faq.map((item) => (
          <div key={item.question} className="border-t border-[#ddd8cd] py-5">
            <h3 className="m-0 mb-2 font-serif text-xl font-normal">{item.question}</h3>
            <p className="m-0 text-[16px] font-light leading-[1.75] text-[#535862]">{item.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
