import Link from "next/link";
import type { ReactNode } from "react";
import type { Status } from "@/data/properties";

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-brass">
      <span aria-hidden className={`h-px w-8 ${light ? "bg-brass/70" : "bg-brass"}`} />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center [&>p:first-child]:justify-center" : "max-w-2xl"}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.1] text-navy-900 md:text-5xl">
        {title}
      </h2>
      {intro && <p className="mt-5 text-base leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="border-b border-line bg-ivory">
      <div className="mx-auto max-w-7xl px-6 pb-16 pt-20 lg:px-10 lg:pb-20 lg:pt-28">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-6 max-w-3xl font-serif text-5xl font-medium leading-[1.05] text-navy-900 md:text-6xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>
        )}
      </div>
    </section>
  );
}

export function StatusBadge({ status }: { status: Status }) {
  const active = status === "Active Offering";
  return (
    <span
      className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] ${
        active ? "text-emerald-800" : "text-muted"
      }`}
    >
      <span
        aria-hidden
        className={`h-1.5 w-1.5 rounded-full ${active ? "bg-emerald-600" : "bg-muted/60"}`}
      />
      {status}
    </span>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "light";
}) {
  const styles = {
    primary: "bg-navy-900 text-white hover:bg-navy-700",
    outline: "border border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white",
    light: "border border-white/60 text-white hover:bg-white hover:text-navy-900",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-3 px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors ${styles}`}
    >
      {children}
    </Link>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={`h-4 w-4 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}
