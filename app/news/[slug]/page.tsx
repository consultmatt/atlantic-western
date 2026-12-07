import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Download, ExternalLink } from "lucide-react"
import { news } from "@/lib/site"
import { CtaBand } from "@/components/cta-band"

const categoryStyles: Record<string, string> = {
  "Land Report": "bg-accent/15 text-accent",
  "Press Release": "bg-primary/10 text-primary",
  Media: "bg-muted text-foreground",
  "Firm News": "bg-secondary text-secondary-foreground",
}

export function generateStaticParams() {
  return news.map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const item = news.find((n) => n.slug === slug)
  if (!item) return { title: "News" }
  return {
    title: item.title,
    description: item.excerpt,
  }
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const item = news.find((n) => n.slug === slug)
  if (!item) notFound()

  const related = news.filter((n) => n.slug !== item.slug && n.category === item.category).slice(0, 3)

  return (
    <main>
      <article className="mx-auto max-w-3xl px-6 py-16 lg:px-8 lg:py-24">
        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to Company News
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${categoryStyles[item.category]}`}
          >
            {item.category}
          </span>
          <span className="text-sm text-muted-foreground">{item.date}</span>
        </div>

        <h1 className="mt-4 text-balance font-serif text-4xl font-semibold leading-tight text-foreground">
          {item.title}
        </h1>

        {item.subtitle && (
          <p className="mt-3 text-sm font-medium uppercase tracking-wide text-muted-foreground">
            {item.subtitle}
          </p>
        )}

        <p className="mt-6 text-pretty text-xl leading-relaxed text-muted-foreground">
          {item.excerpt}
        </p>

        {item.body && item.body.map((para, i) => (
          <p key={i} className="mt-6 text-pretty leading-relaxed text-muted-foreground">
            {para}
          </p>
        ))}

        {item.sourceUrl && (
          <a
            href={item.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent"
          >
            Read on {item.sourceName || "source"}
            <ExternalLink className="size-4" />
          </a>
        )}

        {item.pdfUrl && (
          <a
            href={item.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent"
          >
            <Download className="size-4" />
            Click here to view land report
          </a>
        )}

        {item.category === "Land Report" && (
          <div className="mt-10 rounded-lg border border-border bg-muted/40 p-6">
            <p className="font-serif text-lg font-semibold text-foreground">
              Subscribe to the Wellington Land Report
            </p>
            <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
              Be the first to receive our acclaimed reports the moment they are published.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
            >
              Sign up for our newsletter
              <ArrowRight className="size-4" />
            </Link>
          </div>
        )}
      </article>

      {related.length > 0 && (
        <section className="border-t border-border bg-muted/30">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
            <h2 className="font-serif text-2xl font-semibold text-foreground">Related news</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/news/${rel.slug}`}
                  className="group flex flex-col rounded-lg border border-border bg-card p-6 transition-shadow hover:shadow-lg"
                >
                  <span className="text-sm text-muted-foreground">{rel.date}</span>
                  <h3 className="mt-2 text-balance font-serif text-lg font-semibold leading-snug text-foreground">
                    {rel.title}
                  </h3>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors group-hover:text-accent">
                    Read more
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand
        eyebrow="Media & inquiries"
        title="Get in touch with our team"
        description="For press inquiries or to discuss a transaction, reach out and we'll respond promptly."
      />
    </main>
  )
}
