import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/data/properties";
import { Arrow, StatusBadge } from "./ui";

export default function PropertyCard({
  property,
  priority = false,
}: {
  property: Property;
  priority?: boolean;
}) {
  const image = property.images[0];
  return (
    <article className="group relative flex h-full flex-col border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(16,29,48,0.35)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 bg-white/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-navy-900">
          {property.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <StatusBadge status={property.status} />
        <h3 className="mt-3 font-serif text-2xl font-medium leading-snug text-navy-900">
          <Link href={`/experience/${property.slug}`} className="after:absolute after:inset-0">
            {property.title}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-muted">{property.location}</p>

        <dl className="mt-6 grid grid-cols-2 border-t border-line pt-5 text-sm">
          <div>
            <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">Price</dt>
            <dd className="mt-1 font-medium text-ink">{property.price}</dd>
          </div>
          <div className="border-l border-line pl-5">
            <dt className="text-[10px] uppercase tracking-[0.18em] text-muted">Size</dt>
            <dd className="mt-1 font-medium text-ink">{property.size}</dd>
          </div>
        </dl>

        <span className="mt-auto flex items-center gap-2 pt-6 text-[12px] font-semibold uppercase tracking-[0.16em] text-navy-900">
          View Details
          <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
