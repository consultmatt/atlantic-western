import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import ExperienceBrowser, { ExperienceGrid } from "@/components/ExperienceBrowser";
import { Suspense } from "react";
import { PageHero } from "@/components/ui";
import { properties } from "@/data/properties";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Active offerings and completed transactions across office, retail, industrial and land & development.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        eyebrow="Experience"
        title="A track record built one transaction at a time"
        intro="Explore our active offerings and a selection of completed transactions across office, retail, industrial and land & development."
      />
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Suspense fallback={<ExperienceGrid properties={properties} />}>
            <ExperienceBrowser properties={properties} />
          </Suspense>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
