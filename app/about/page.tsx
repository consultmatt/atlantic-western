import type { Metadata } from "next";
import Image from "next/image";
import CtaBand from "@/components/CtaBand";
import { PageHero, SectionHeading } from "@/components/ui";
import { services, site, stats, team } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: site.description,
};

const principles = [
  {
    title: "Senior-led",
    body: "Every engagement is led by a principal from first meeting to closing. Clients are never handed off.",
  },
  {
    title: "Rigorous",
    body: "Institutional-quality underwriting and market research inform every recommendation we make.",
  },
  {
    title: "Discreet",
    body: "We protect our clients' confidentiality and run focused processes that minimize market disruption.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the Firm"
        title="Independent advice for consequential decisions"
        intro={`${site.name} was founded on a simple premise: owners and investors deserve institutional-caliber advice with the focus and accountability of a boutique.`}
      />

      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-10">
          <div className="relative aspect-[4/5] overflow-hidden bg-sand">
            <Image
              src="https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&w=1400&q=80"
              alt="Boardroom overlooking the city"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading eyebrow="Our Approach" title="Fewer clients. Deeper relationships." />
            <div className="mt-8 space-y-5 text-[17px] leading-relaxed text-muted">
              <p>
                We deliberately limit the number of assignments we accept so that every client
                receives the full attention of our senior team. That focus allows us to know each
                asset intimately and represent it with conviction.
              </p>
              <p>
                Our practice spans investment sales, capital advisory and development advisory
                across office, retail, industrial and land. Whether advising on a single asset or a
                multi-market portfolio, our objective is the same: the best risk-adjusted outcome
                for our client.
              </p>
            </div>
            <dl className="mt-12 grid grid-cols-2 gap-px border border-line bg-line">
              {stats.map((s) => (
                <div key={s.label} className="bg-white p-6">
                  <dd className="font-serif text-4xl text-navy-900">{s.value}</dd>
                  <dt className="mt-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading eyebrow="Principles" title="How we work" align="center" />
          <ul className="mt-16 grid gap-12 md:grid-cols-3">
            {principles.map((p) => (
              <li key={p.title} className="border-t border-navy-900 pt-8">
                <h3 className="font-serif text-3xl font-medium text-navy-900">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Leadership"
            title="The team behind every assignment"
            intro="Placeholder team members. Replace with real names, titles, bios and headshots."
          />
          <ul className="mt-14 grid gap-8 md:grid-cols-3">
            {team.map((m) => (
              <li key={m.name} className="border border-line p-8">
                <div
                  aria-hidden
                  className="flex h-20 w-20 items-center justify-center bg-navy-900 font-serif text-2xl text-white"
                >
                  {m.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <h3 className="mt-8 font-serif text-2xl font-medium text-navy-900">{m.name}</h3>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-brass">
                  {m.role}
                </p>
                <p className="mt-5 leading-relaxed text-muted">{m.bio}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-white pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 pt-24 lg:px-10">
          <SectionHeading eyebrow="Services" title="What we do" />
          <ul className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <li key={s.title} className="bg-white p-8">
                <h3 className="font-serif text-2xl font-medium text-navy-900">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
