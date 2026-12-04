import { Arrow, ButtonLink } from "./ui";

export default function CtaBand() {
  return (
    <section className="bg-navy-900">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-10 px-6 py-20 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div>
          <h2 className="max-w-2xl font-serif text-4xl font-medium leading-tight text-white md:text-5xl">
            Considering a sale, acquisition or recapitalization?
          </h2>
          <p className="mt-4 text-white/65">
            Start a confidential conversation with a member of our team.
          </p>
        </div>
        <ButtonLink href="/contact" variant="light">
          Contact Us <Arrow />
        </ButtonLink>
      </div>
    </section>
  );
}
