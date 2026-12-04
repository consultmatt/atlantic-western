import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { NewsGrid } from "@/components/news-grid"
import { CtaBand } from "@/components/cta-band"

export const metadata: Metadata = {
  title: "News",
  description: "Recent transactions, market insights, and firm announcements from Atlantic Western.",
}

export default function NewsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Insights & Announcements"
        title="News from the firm"
        description="Transaction announcements, market commentary, and firm updates."
      />
      <NewsGrid />
      <CtaBand
        eyebrow="Press"
        title="For press inquiries or to discuss a transaction"
      />
    </main>
  )
}
