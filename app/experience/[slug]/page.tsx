import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PropertyCard from "@/components/PropertyCard";
import { Arrow, ButtonLink, Eyebrow, StatusBadge } from "@/components/ui";
import { getPropertyBySlug, getRelatedProperties, properties } from "@/data/properties";
import { site } from "@/data/site";

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/experience/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return {};
  return {
    title: property.title,
    description: property.summary,
    openGraph: { images: [property.images[0].src] },
  };
}

export default async function PropertyPage({ params }: PageProps<"/experience/[slug]">) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const [hero, ...gallery] = property.images;
  const related = getRelatedProperties(property);

  const specs = [
    { label: "Price", value: property.price },
    { label: "Size", value: property.size },
    { label: "Location", value: property.location },
    { label: "Status", value: <StatusBadge status={property.status} /> },
    { label: "Category", value: property.category },
  ];

  return (
    <>
      {/* Hero image */}
      <section className="relative isolate h-[62svh] min-h-[420px] overflow-hidden bg-navy-950">
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-navy-950/10"
        />
        <div className="mx-auto flex h-full max-w-7xl flex-col justify-between px-6 pb-14 pt-8 lg:px-10">
          <Link
            href="/experience"
            className="group inline-flex w-fit items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-white/80 transition-colors hover:text-white"
          >
            <Arrow className="rotate-180 transition-transform group-hover:-translate-x-1" />
            Back to Experience
          </Link>
          <div>
            <Eyebrow light>{property.category}</Eyebrow>
            <h1 className="mt-5 max-w-4xl font-serif text-5xl font-medium leading-[1.05] text-white md:text-7xl">
              {property.title}
            </h1>
            <p className="mt-4 text-lg text-white/75">{property.location}</p>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:gap-20 lg:px-10">
          <div className="lg:col-span-8">
            <p className="font-serif text-2xl leading-snug text-navy-900 md:text-3xl">
              {property.summary}
            </p>

            <div className="mt-12 border-t border-line pt-12">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
                Overview
              </h2>
              <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-ink/85">
                {property.fullDescription.map((para) => (
                  <p key={para.slice(0, 32)}>{para}</p>
                ))}
              </div>
            </div>

            <div className="mt-14 border-t border-line pt-12">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
                Property Highlights
              </h2>
              <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
                {property.highlights.map((h) => (
                  <li key={h} className="flex gap-4 border-b border-line py-4 text-ink/85">
                    <span aria-hidden className="mt-2.5 h-px w-4 shrink-0 bg-brass" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            {gallery.length > 0 && (
              <div className="mt-14 grid gap-4 sm:grid-cols-2">
                {gallery.map((g) => (
                  <div key={g.src} className="relative aspect-[4/3] overflow-hidden bg-sand">
                    <Image
                      src={g.src}
                      alt={g.alt}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Specs sidebar */}
          <aside className="lg:col-span-4">
            <div className="space-y-6 lg:sticky lg:top-28">
              <div className="border border-line bg-ivory p-8">
                <h2 className="font-serif text-2xl font-medium text-navy-900">Key Specifications</h2>
                <dl className="mt-6">
                  {specs.map((s) => (
                    <div
                      key={s.label}
                      className="flex items-center justify-between gap-6 border-t border-line py-4 first:border-t-0 first:pt-0"
                    >
                      <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                        {s.label}
                      </dt>
                      <dd className="text-right font-medium text-ink">{s.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="bg-navy-900 p-8 text-white">
                <h2 className="font-serif text-2xl font-medium">Inquire About This Property</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {property.status === "Active Offering"
                    ? "Request the offering memorandum or schedule a tour with our team."
                    : "Learn more about this assignment and how we can help with yours."}
                </p>
                <div className="mt-6 space-y-2 text-sm">
                  <a href={`tel:${site.phone.replace(/[^\d]/g, "")}`} className="block hover:text-brass">
                    {site.phone}
                  </a>
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent(`Inquiry: ${property.title}`)}`}
                    className="block break-all hover:text-brass"
                  >
                    {site.email}
                  </a>
                </div>
                <div className="mt-8">
                  <ButtonLink href="/contact" variant="light">
                    Contact Our Team <Arrow />
                  </ButtonLink>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related */}
      <section className="border-t border-line bg-ivory py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex items-end justify-between gap-6">
            <h2 className="font-serif text-4xl font-medium text-navy-900">More Experience</h2>
            <Link
              href="/experience"
              className="group hidden items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-navy-900 sm:inline-flex"
            >
              Back to Experience
              <Arrow className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <li key={p.id}>
                <PropertyCard property={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
