import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, MapPin, Building2, Briefcase, Users, DollarSign } from "lucide-react"
import {
  transactions,
  getTransaction,
  getRelatedTransactions,
  assetClassImages,
  assetClassLabels,
  serviceLabels,
  clientTypeLabels,
} from "@/lib/transactions"
import { TransactionCard } from "@/components/transaction-card"
import { CtaBand } from "@/components/cta-band"

export function generateStaticParams() {
  return transactions.map((t) => ({ slug: t.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const t = getTransaction(slug)
  if (!t) return { title: "Transaction Not Found" }
  return {
    title: t.title,
    description: t.overview.slice(0, 155),
  }
}

export default async function DealPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const t = getTransaction(slug)
  if (!t) notFound()

  const related = getRelatedTransactions(slug)

  const facts = [
    { icon: MapPin, label: "Address", value: t.address || t.location },
    { icon: Building2, label: "Asset Class", value: assetClassLabels[t.assetClass] },
    { icon: Briefcase, label: "Service", value: serviceLabels[t.service] },
    { icon: Users, label: "Client", value: clientTypeLabels[t.clientType] },
    ...(t.value ? [{ icon: DollarSign, label: "Transaction Value", value: t.value }] : []),
  ]

  return (
    <main>
      <section className="relative isolate overflow-hidden bg-primary">
        <Image
          src={t.image || assetClassImages[t.assetClass] || "/placeholder.svg"}
          alt={t.title}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-primary/30" />
        <div className="relative mx-auto flex max-w-7xl flex-col justify-end px-6 py-16 lg:px-8 lg:py-20 min-h-[26rem]">
          <Link
            href="/experience"
            className="inline-flex w-fit items-center gap-2 text-sm font-medium text-primary-foreground/80 transition-colors hover:text-primary-foreground"
          >
            <ArrowLeft className="size-4" />
            All Transactions
          </Link>
          <span className="mt-6 w-fit rounded-full bg-primary/80 px-3 py-1 text-xs font-medium text-primary-foreground">
            {assetClassLabels[t.assetClass]}
          </span>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-tight text-primary-foreground sm:text-5xl">
            {t.title}
          </h1>
          <p className="mt-3 text-lg text-primary-foreground/80">{t.location}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-2xl font-semibold text-foreground">Overview</h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              {t.overview}
            </p>
            {t.outcome && (
              <>
                <h2 className="mt-10 font-serif text-2xl font-semibold text-foreground">
                  Our Role & Outcome
                </h2>
                <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
                  {t.outcome}
                </p>
              </>
            )}
            {t.client && (
              <p className="mt-8 border-l-2 border-accent pl-4 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Client:</span> {t.client}
              </p>
            )}
          </div>

          <aside className="lg:col-span-1">
            <div className="sticky top-24 rounded-lg border border-border bg-card p-6">
              <h3 className="font-serif text-lg font-semibold text-foreground">Transaction Details</h3>
              <dl className="mt-5 flex flex-col gap-5">
                {facts.map((f) => (
                  <div key={f.label} className="flex items-start gap-3">
                    <f.icon className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {f.label}
                      </dt>
                      <dd className="mt-0.5 font-medium text-foreground">{f.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <Link
                href="/contact"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Discuss a Similar Asset
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-border bg-muted">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
            <h2 className="font-serif text-2xl font-semibold text-foreground">Related Transactions</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <TransactionCard key={r.slug} transaction={r} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </main>
  )
}
