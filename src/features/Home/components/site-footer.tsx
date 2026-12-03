import Image from "next/image";
import Link from "next/link";
import { Ht } from "@/src/data/neighborhoods";
import { SOCIAL_LINKS } from "@/src/lib/social-links";

export function SiteFooter() {
  return (
    <footer className="bg-[#23252d] px-5 pb-10 pt-12 md:px-8 lg:px-12 xl:px-[394px]">
      <div className="mx-auto max-w-[1125px] text-[#5f6575]">
        <div className="grid grid-cols-1 gap-10 border-b border-[rgba(91,97,111,0.3)] pb-10 md:grid-cols-[1.08fr_0.84fr_1.45fr]">
          <div>
            <Image
              src="/images/MCS_Stacked_DarkBackground.png"
              alt="Miami New Development"
              width={162}
              height={36}
              className="mb-4 h-8 w-auto object-contain opacity-95"
            />
            <div className="border-t border-[rgba(210,176,114,0.5)] pt-5 text-[14px] leading-[1.55] text-[#596071]">
              <p className="m-0">Presented by</p>
              <p className="m-0 mt-2">Zachary Akers, Global Real Estate Advisor</p>
              <p className="m-0 mt-2">ONE Sotheby&apos;s International Realty</p>
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-[12px] uppercase tracking-[0.32em] text-[#d2b072]">Contact</h4>
            <div className="space-y-3 text-[14px] leading-[1.45] text-[#596071]">
              <a className="block transition-colors duration-200 hover:text-[#d2b072]" href="tel:3053435371">
                (305) 343-5371
              </a>
              <a
                className="block transition-colors duration-200 hover:text-[#d2b072]"
                href="mailto:Zakers@onesothebysrealty.com"
              >
                Zakers@onesothebysrealty.com
              </a>
              <a
                className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:underline"
                style={{ color: "#25D366" }}
                href="https://wa.me/13053435371?text=Hi%20Zachary%2C%20I%27d%20like%20to%20connect%20regarding%20Miami%20luxury%20real%20estate."
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>💬</span>
                WhatsApp: +1 305-343-5371
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-[12px] uppercase tracking-[0.32em] text-[#d2b072]">Legal</h4>
            <div className="space-y-3 text-[13px] leading-[1.6] text-[#596071]">
              <p className="m-0">
                © 2026 · All rights reserved. Sotheby&apos;s International Realty® is a registered
                trademark. Each office is independently owned and operated.
              </p>
              <p className="m-0 inline-flex items-center gap-2">
                <span className="text-[#d2b072]">⌂</span>
                Equal Housing Opportunity
              </p>
            </div>
          </div>
        </div>

        <nav
          aria-label="Neighborhoods"
          className="flex flex-wrap gap-x-5 gap-y-2 border-b border-[rgba(91,97,111,0.3)] py-6 text-[13px]"
        >
          {Object.entries(Ht).map(([slug, hood]) => (
            <Link
              key={slug}
              href={`/neighborhood/${slug}`}
              prefetch={false}
              className="text-[#6e7485] transition-colors hover:text-[#d2b072]"
            >
              {hood.name}
            </Link>
          ))}
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.href}
              href={social.href}
              target="_blank"
              rel="me noopener"
              className="text-[#d2b072] hover:underline"
            >
              {social.label}
            </a>
          ))}
        </nav>

        <div className="grid grid-cols-1 gap-8 border-b border-[rgba(91,97,111,0.3)] py-6 text-[13px] leading-[1.72] text-[#4f5566] md:grid-cols-2 md:gap-12">
          <p className="m-0">
            This is not intended to solicit property already listed. Pricing, floorplans,
            finishes, amenities, square footage, delivery dates, and availability are subject
            to change without notice and are not guaranteed. Renderings are artist conceptions.
          </p>
          <p className="m-0">
            All information is provided by developers and third-party sources and should be
            independently verified before making any purchasing decision.
          </p>
        </div>

        <div className="flex flex-col gap-4 pt-5 text-[13px] leading-[1.5] md:flex-row md:items-center md:justify-between">
          <Image
            src="/images/MCS_Stacked_DarkBackground.png"
            alt="Miami New Development"
            width={135}
            height={30}
            className="h-6 w-auto object-contain opacity-75"
          />
          <div className="flex flex-wrap items-center gap-3 text-[#6e7485]">
            <a href="/privacy" className="hover:text-[#d2b072] transition-colors underline">
              Privacy Policy
            </a>
            <span>·</span>
            <span>All figures are estimates</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
