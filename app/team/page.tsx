import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Mail, Phone, Smartphone } from "lucide-react"
import { team } from "@/lib/site"
import { PageHero } from "@/components/page-hero"
import { CtaBand } from "@/components/cta-band"
import { ExpandableBio } from "@/components/expandable-bio"

export const metadata: Metadata = {
  title: "Team",
  description:
    "Meet the principals of Atlantic Western — a senior, principal-led advisory team led by Brad Scherer, Wellington's premier equestrian and polo broker.",
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
}

export default function TeamPage() {
  return (
    <main>
      <PageHero
        eyebrow="Our People"
        title="A senior team, on every engagement"
        description="Atlantic Western is principal-led. When you work with us, you work directly with experienced advisors who are personally accountable for your outcome."
      />

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-16 lg:gap-20">
          {team.map((member, index) => (
            <article
              key={member.name}
              className="grid gap-10 border-t border-border pt-16 first:border-t-0 first:pt-0 lg:grid-cols-5 lg:gap-14"
            >
              <div
                className={`lg:col-span-2 lg:flex lg:justify-center ${
                  index % 2 === 1 ? "lg:order-last" : ""
                }`}
              >
                {member.image ? (
                  <div className="relative size-52 shrink-0 overflow-hidden rounded-full border border-border shadow-sm md:size-64">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      sizes="256px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex size-52 shrink-0 items-center justify-center rounded-full border border-border bg-secondary shadow-sm md:size-64"
                  >
                    <span className="font-serif text-5xl font-semibold text-secondary-foreground md:text-6xl">
                      {getInitials(member.name)}
                    </span>
                  </div>
                )}
              </div>

              <div className="lg:col-span-3">
                <h2 className="font-serif text-3xl font-semibold text-foreground">{member.name}</h2>
                <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-accent">{member.title}</p>
                <ExpandableBio intro={member.bio} paragraphs={member.fullBio} />
                {member.focus && member.focus.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {member.focus.map((f) => (
                      <span
                        key={f}
                        className="rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-foreground"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                )}
                {member.contact && (
                  <div className="mt-7 flex flex-col gap-3 border-t border-border pt-6">
                    {member.contact.email && (
                      <a
                        href={`mailto:${member.contact.email}`}
                        className="inline-flex items-center gap-2.5 text-sm font-semibold text-primary transition-colors hover:text-accent"
                      >
                        <Mail className="size-4 shrink-0" />
                        {member.contact.email}
                      </a>
                    )}
                    {member.contact.office && (
                      <a
                        href={`tel:${member.contact.office.replace(/[^0-9]/g, "")}`}
                        className="inline-flex items-center gap-2.5 text-sm font-semibold text-primary transition-colors hover:text-accent"
                      >
                        <Phone className="size-4 shrink-0" />
                        <span>
                          Office <span className="text-muted-foreground">·</span> {member.contact.office}
                        </span>
                      </a>
                    )}
                    {member.contact.cell && (
                      <a
                        href={`tel:${member.contact.cell.replace(/[^0-9]/g, "")}`}
                        className="inline-flex items-center gap-2.5 text-sm font-semibold text-primary transition-colors hover:text-accent"
                      >
                        <Smartphone className="size-4 shrink-0" />
                        <span>
                          Cell <span className="text-muted-foreground">·</span> {member.contact.cell}
                        </span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Get in Touch
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>

      <CtaBand />
    </main>
  )
}
