import type { Metadata } from "next"
import { news } from "@/lib/site"
import { PageHero } from "@/components/page-hero"
import { CtaBand } from "@/components/cta-band"
import { NewsGrid } from "@/components/news-grid"

export const metadata: Metadata = {
  title: "Company News",
  description:
    "Land reports, press releases and media coverage from Atlantic Western across Florida commercial, land and equestrian real estate.",
}

export default function NewsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Insights & Announcements"
        title="Company News"
        description="Our acclaimed Wellington Land Report, firm milestones and media coverage from across our Florida practice."
      />

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <NewsGrid items={news} />
      </section>

      <CtaBand
        eyebrow="Media & inquiries"
        title="Get in touch with our team"
        description="For press inquiries or to discuss a transaction, reach out and we'll respond promptly."
      />
    </main>
  )
}
