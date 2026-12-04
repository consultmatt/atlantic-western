import { Arrow, ButtonLink, Eyebrow } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="bg-ivory">
      <div className="mx-auto max-w-7xl px-6 py-32 lg:px-10">
        <Eyebrow>404</Eyebrow>
        <h1 className="mt-6 font-serif text-6xl font-medium text-navy-900">Page not found</h1>
        <p className="mt-6 max-w-lg text-lg text-muted">
          The page you&apos;re looking for may have moved or is no longer available.
        </p>
        <div className="mt-10">
          <ButtonLink href="/experience">
            View Our Experience <Arrow />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
