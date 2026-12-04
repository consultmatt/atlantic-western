"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { NewsItem } from "@/lib/site"

const categoryStyles: Record<string, string> = {
  "Land Report": "bg-accent/15 text-accent",
  "Press Release": "bg-primary/10 text-primary",
  Media: "bg-muted text-foreground",
  "Firm News": "bg-secondary text-secondary-foreground",
}

const filters = ["All", "Land Report", "Media", "Press Release", "Firm News"] as const
type Filter = (typeof filters)[number]

export function NewsGrid({ items }: { items: NewsItem[] }) {
  const [active, setActive] = useState<Filter>("All")

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: items.length }
    for (const item of items) {
      map[item.category] = (map[item.category] ?? 0) + 1
    }
    return map
  }, [items])

  const visible = useMemo(
    () => (active === "All" ? items : items.filter((n) => n.category === active)),
    [active, items],
  )

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter news by type">
        {filters.map((f) => {
          const isActive = active === f
          const count = counts[f] ?? 0
          return (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(f)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:bg-muted"
              }`}
            >
              {f}
              <span
                className={`text-xs ${isActive ? "text-primary-foreground/70" : "text-muted-foreground"}`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {visible.length > 0 ? (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <Link
              key={item.slug}
              href={`/news/${item.slug}`}
              className="group flex flex-col rounded-lg border border-border bg-card p-6 transition-shadow hover:shadow-lg"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${categoryStyles[item.category]}`}
                >
                  {item.category}
                </span>
                <span className="text-sm text-muted-foreground">{item.date}</span>
              </div>
              <h3 className="mt-4 text-balance font-serif text-xl font-semibold leading-snug text-foreground">
                {item.title}
              </h3>
              <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
                {item.excerpt}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors group-hover:text-accent">
                Read more
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <p className="mt-10 rounded-lg border border-dashed border-border bg-card p-10 text-center text-muted-foreground">
          No news items in this category yet.
        </p>
      )}
    </div>
  )
}
