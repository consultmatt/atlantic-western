import Link from "next/link"
import Image from "next/image"
import { assetClassLabels, assetClassImages, type Transaction } from "@/lib/transactions"

export function TransactionCard({ transaction }: { transaction: Transaction }) {
  return (
    <Link href={`/experience/${transaction.slug}`} className="group block overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-lg">
      <div className="aspect-[16/10] overflow-hidden bg-muted">
        <Image
          src={transaction.image || assetClassImages[transaction.assetClass] || "/placeholder.svg"}
          alt={transaction.title}
          width={600}
          height={375}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">{assetClassLabels[transaction.assetClass]}</p>
        <h3 className="mt-1 font-serif text-lg font-semibold text-foreground group-hover:text-primary">{transaction.title}</h3>
        <p className="mt-1 text-sm text-muted-foreground">{transaction.location}</p>
        {transaction.value && <p className="mt-2 text-sm font-medium text-primary">{transaction.value}</p>}
      </div>
    </Link>
  )
}
