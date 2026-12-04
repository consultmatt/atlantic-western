import Link from "next/link";
import { navLinks, site } from "@/data/site";
import { categories } from "@/data/properties";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-12 lg:px-10">
        <div className="md:col-span-5">
          <p className="font-serif text-3xl text-white">{site.name}</p>
          <p className="mt-2 text-[11px] uppercase tracking-[0.22em] text-brass">
            {site.tagline}
          </p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed">{site.description}</p>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
            Firm
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="transition-colors hover:text-white">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
            Sectors
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            {categories.map((c) => (
              <li key={c}>
                <Link
                  href={`/experience?category=${encodeURIComponent(c)}`}
                  className="transition-colors hover:text-white"
                >
                  {c}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
            Office
          </h2>
          <address className="mt-5 space-y-3 text-sm not-italic leading-relaxed">
            <p>
              {site.address.line1}
              <br />
              {site.address.line2}
            </p>
            <p>
              <a href={`tel:${site.phone.replace(/[^\d]/g, "")}`} className="hover:text-white">
                {site.phone}
              </a>
              <br />
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs text-white/50 sm:flex-row sm:justify-between lg:px-10">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <p>Information deemed reliable but not guaranteed.</p>
        </div>
      </div>
    </footer>
  );
}
