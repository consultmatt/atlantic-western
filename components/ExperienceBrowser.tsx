"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { categories, type Category, type Property } from "@/data/properties";
import PropertyCard from "./PropertyCard";

type Filter = "All" | Category;
const filters: Filter[] = ["All", ...categories];

const toFilter = (value: string | null): Filter =>
  value && (filters as string[]).includes(value) ? (value as Filter) : "All";

/** Reads ?category= so deep links like /experience?category=Industrial work. */
export default function ExperienceBrowser({ properties }: { properties: Property[] }) {
  const searchParams = useSearchParams();
  return (
    <ExperienceGrid
      properties={properties}
      initial={toFilter(searchParams.get("category"))}
    />
  );
}

/** The filterable grid. Also used on its own as the prerendered fallback. */
export function ExperienceGrid({
  properties,
  initial = "All",
}: {
  properties: Property[];
  initial?: Filter;
}) {
  const [active, setActive] = useState<Filter>(initial);

  const select = (f: Filter) => {
    setActive(f);
    const url = new URL(window.location.href);
    if (f === "All") url.searchParams.delete("category");
    else url.searchParams.set("category", f);
    window.history.replaceState(null, "", url);
  };

  const visible =
    active === "All" ? properties : properties.filter((p) => p.category === active);

  const countFor = (f: Filter) =>
    f === "All" ? properties.length : properties.filter((p) => p.category === f).length;

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
        <div
          role="toolbar"
          aria-label="Filter by category"
          className="-mx-6 flex gap-2 overflow-x-auto px-6 md:mx-0 md:flex-wrap md:px-0"
        >
          {filters.map((f) => {
            const isActive = f === active;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={isActive}
                onClick={() => select(f)}
                className={`shrink-0 border px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors duration-200 ${
                  isActive
                    ? "border-navy-900 bg-navy-900 text-white"
                    : "border-line bg-white text-muted hover:border-navy-900 hover:text-navy-900"
                }`}
              >
                {f}
                <span className={`ml-2 ${isActive ? "text-white/60" : "text-muted/60"}`}>
                  {countFor(f)}
                </span>
              </button>
            );
          })}
        </div>
        <p className="text-sm text-muted" aria-live="polite">
          Showing {visible.length} of {properties.length}
        </p>
      </div>

      <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p, i) => (
          <li
            key={`${active}-${p.id}`}
            className="animate-fade-up"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <PropertyCard property={p} priority={i < 3} />
          </li>
        ))}
      </ul>
    </div>
  );
}
