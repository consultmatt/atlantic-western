import Link from "next/link"
import Image from "next/image"
import {
  assetClassImages,
  assetClassLabels,
  serviceLabels,
  type Transaction,
} from "@/lib/transactions"

export function TransactionCard({ transaction: t }: { transaction: Transaction }) {
  return (
    <Link
      href={`/experience/${t.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-lg"
    >
      <div className="relative h-52 overflow-hidden">
        <Image
          src={t.image || assetClassImages[t.assetClass] || "/placeholder.svg"}
          alt={t.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-primary/90 px-3 py-1 text-xs font-medium text-primary-foreground">
          {assetClassLabels[t.assetClass]}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium uppercase tracking-wider text-accent">
          {serviceLabels[t.service]}
        </p>
        <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-foreground">
          {t.title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">{t.location}</p>
        <p className="mt-4 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {t.overview}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
          <p className="text-sm font-semibold text-accent">{t.value || "Undisclosed"}</p>
          {t.year && (
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {t.year}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
