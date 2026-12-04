"use client"

import { useState } from "react"
import { transactions, assetClassLabels, type AssetClass } from "@/lib/transactions"
import { TransactionCard } from "./transaction-card"

const filters: (AssetClass | "all")[] = ["all", "equestrian", "land", "retail", "office", "industrial", "multifamily", "hospitality"]

export function ExperienceExplorer() {
  const [active, setActive] = useState<AssetClass | "all">("all")
  const visible = active === "all" ? transactions : transactions.filter((t) => t.assetClass === active)

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`rounded-md px-4 py-2 text-sm font-medium ${active === f ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}
          >
            {f === "all" ? "All" : assetClassLabels[f]}
          </button>
        ))}
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.slice(0, 12).map((t) => (
          <TransactionCard key={t.slug} transaction={t} />
        ))}
      </div>
    </section>
  )
}
