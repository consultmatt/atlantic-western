import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PropertyCard from "@/components/PropertyCard";
import { PageHero } from "@/components/ui";
import { getActiveOfferings } from "@/data/properties";

export const metadata: Metadata = {
  title: "Offerings",
  description: "Commercial real estate opportunities currently offered by the firm.",
};

export default function OfferingsPage() {
  const offerings = getActiveOfferings();
  return (
    <>
      <PageHero
        eyebrow="Current Offerings"
        title="Opportunities currently in market"
        intro="Contact our team to request an offering memorandum, financial package or property tour. Additional off-market opportunities are available to qualified investors."
      />
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="border-b border-line pb-6 text-sm text-muted">
            {offerings.length} active offerings
          </p>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {offerings.map((p, i) => (
              <li key={p.id}>
                <PropertyCard property={p} priority={i < 3} />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
