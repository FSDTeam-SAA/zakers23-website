import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ATMA Miami | Aman-Branded Brickell Bay Residences",
  description: "ATMA Miami by Aman at 1111 Brickell Bay Drive: hotel, residences and ATMA Club, due 2031. Register for pricing and floor plans.",
  alternates: { canonical: "/atma" },
  openGraph: { url: "/atma", images: [{ url: "/images/atma/atma-miami-by-aman-brickell-bay-tower.webp", alt: "ATMA Miami by Aman" }] },
};

export default function AtmaLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
