"use client"

import { useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  transactions,
  assetClassLabels,
  type AssetClass,
} from "@/lib/transactions"
import { TransactionCard } from "@/components/transaction-card"

type Filter = "all" | AssetClass

const filterOrder: AssetClass[] = [
  "equestrian",
  "land",
  "agricultural",
  "retail",
  "office",
  "industrial",
  "multifamily",
  "hospitality",
]

export function ExperienceExplorer() {
  const searchParams = useSearchParams()
  const initial = searchParams.get("category") as Filter | null
  const [active, setActive] = useState<Filter>(
    initial && filterOrder.includes(initial as AssetClass) ? initial : "all",
  )

  const filters = useMemo(() => {
    const present = new Set(transactions.map((t) => t.assetClass))
    return filterOrder.filter((f) => present.has(f))
  }, [])

  const visible = useMemo(() => {
    const filtered =
      active === "all" ? transactions : transactions.filter((t) => t.assetClass === active)
    // Sort by year descending (most recent first); undated entries go last.
    // Entries may list multiple years (e.g. "1999, 2004 & 2015"), so use the
    // most recent year mentioned.
    const latestYear = (value?: string) => {
      if (!value) return Number.NEGATIVE_INFINITY
      const matches = value.match(/\d{4}/g)
      if (!matches) return Number.NEGATIVE_INFINITY
      return Math.max(...matches.map(Number))
    }
    // Fall back to `sortYear` (ordering-only) when `year` is not displayed.
    const orderValue = (t: (typeof filtered)[number]) =>
      Math.max(latestYear(t.year), latestYear(t.sortYear))
    return [...filtered].sort((a, b) => orderValue(b) - orderValue(a))
  }, [active])

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter transactions by category">
        <FilterButton active={active === "all"} onClick={() => setActive("all")}>
          All Transactions
        </FilterButton>
        {filters.map((f) => (
          <FilterButton key={f} active={active === f} onClick={() => setActive(f)}>
            {assetClassLabels[f]}
          </FilterButton>
        ))}
      </div>

      <p className="mt-3 text-xs text-muted-foreground">
        Transactions are listed in reverse chronological order (most recent first).
      </p>

      <p className="mt-6 text-sm text-muted-foreground">
        Showing {visible.length} {visible.length === 1 ? "transaction" : "transactions"}
        {active !== "all" && ` in ${assetClassLabels[active as AssetClass]}`}
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((t) => (
          <TransactionCard key={t.slug} transaction={t} />
        ))}
      </div>
    </div>
  )
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-card text-foreground hover:border-accent hover:text-accent",
      )}
    >
      {children}
    </button>
  )
}
