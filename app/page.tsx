import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PropertyCard from "@/components/PropertyCard";
import { Arrow, ButtonLink, Eyebrow, SectionHeading } from "@/components/ui";
import { getFeaturedProperties } from "@/data/properties";
import { services, site, stats } from "@/data/site";

export default function Home() {
  const featured = getFeaturedProperties();

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[calc(100svh-5rem)] items-end overflow-hidden bg-navy-950">
        <Image
          src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=2400&q=80"
          alt="City skyline at dusk"
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover opacity-55"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/20"
        />
        <div className="mx-auto w-full max-w-7xl px-6 pb-20 pt-32 lg:px-10 lg:pb-28">
          <Eyebrow light>{site.tagline}</Eyebrow>
          <h1 className="mt-7 max-w-4xl font-serif text-5xl font-medium leading-[1.02] text-white sm:text-6xl lg:text-[5.25rem]">
            Institutional judgment.
            <br />
            <em className="font-normal text-white/80">Boutique attention.</em>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/75">
            We advise owners, investors and developers on the acquisition, disposition and
            capitalization of office, retail, industrial and land assets.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/offerings" variant="light">
              View Current Offerings <Arrow />
            </ButtonLink>
            <Link
              href="/experience"
              className="inline-flex items-center gap-3 px-2 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] text-white/80 transition-colors hover:text-white"
            >
              Our Track Record <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section aria-label="Firm statistics" className="border-b border-line bg-white">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-6 lg:grid-cols-4 lg:px-10">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-10 lg:py-14 ${i % 2 === 1 ? "border-l border-line pl-6" : ""} ${
                i > 1 ? "border-t border-line lg:border-t-0" : ""
              } ${i > 0 ? "lg:border-l lg:border-line lg:pl-10" : ""}`}
            >
              <dd className="font-serif text-5xl font-medium text-navy-900 lg:text-6xl">
                {s.value}
              </dd>
              <dt className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                {s.label}
              </dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Featured properties */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Featured Properties"
              title="Select opportunities currently in market"
              intro="A curated selection of active offerings across our core sectors."
            />
            <Link
              href="/experience"
              className="group inline-flex shrink-0 items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-navy-900"
            >
              View All Experience
              <Arrow className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <li key={p.id}>
                <PropertyCard property={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                eyebrow="Services"
                title="Advisory across the capital stack"
                intro="Senior-level attention on every assignment, supported by rigorous underwriting and a national network of capital."
              />
              <div className="mt-10">
                <ButtonLink href="/about" variant="outline">
                  About the Firm <Arrow />
                </ButtonLink>
              </div>
            </div>
          </div>
          <ol className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:col-span-8">
            {services.map((s, i) => (
              <li key={s.title} className="bg-white p-10">
                <span className="font-serif text-lg text-brass">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 font-serif text-3xl font-medium text-navy-900">{s.title}</h3>
                <p className="mt-4 leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
