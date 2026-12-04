import type { Metadata } from "next"
import Image from "next/image"
import { site } from "@/lib/site"
import { PageHero } from "@/components/page-hero"
import { ExpandableBio } from "@/components/expandable-bio"
import { CtaBand } from "@/components/cta-band"

export const metadata: Metadata = {
  title: "Team",
  description: "Meet the principals and advisors of Atlantic Western.",
}

export default function TeamPage() {
  return (
    <main>
      <PageHero
        eyebrow="Our People"
        title="Senior-led. Personally accountable."
        description="Every engagement is led by a principal from first conversation through closing."
        image="/images/team-placeholder.png"
        imageAlt="Atlantic Western team"
      />
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {site.team.map((member) => (
            <div key={member.name} className="rounded-lg border border-border bg-card p-8">
              <div className="aspect-square w-32 overflow-hidden rounded-full bg-muted">
                {member.image && (
                  <Image src={member.image} alt={member.name} width={128} height={128} className="h-full w-full object-cover" />
                )}
              </div>
              <h2 className="mt-6 font-serif text-2xl font-semibold">{member.name}</h2>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-accent">{member.role}</p>
              <ExpandableBio bio={member.bio} />
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </main>
  )
}
