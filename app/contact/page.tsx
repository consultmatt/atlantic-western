import type { Metadata } from "next";
import { Eyebrow, PageHero } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${site.name} regarding an offering, a potential assignment or general inquiries.`,
};

const inquiryTypes = [
  { title: "Current Offerings", body: "Request an offering memorandum, financials or a property tour." },
  { title: "Selling an Asset", body: "Discuss a confidential valuation or disposition strategy." },
  { title: "Acquisitions", body: "Share your investment criteria for on- and off-market opportunities." },
  { title: "Capital Advisory", body: "Debt, equity, joint-venture and recapitalization needs." },
  { title: "Development & Land", body: "Site selection, entitlement strategy and land sales." },
  { title: "General Inquiries", body: "Media, partnerships and anything else." },
];

const telHref = `tel:${site.phone.replace(/[^\d]/g, "")}`;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start a confidential conversation"
        intro="Reach out directly to our team. Every inquiry is answered by a principal, typically within one business day."
      />

      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <div className="grid gap-px border border-line bg-line">
              <a href={telHref} className="group bg-white p-8 transition-colors hover:bg-ivory">
                <Eyebrow>Call</Eyebrow>
                <p className="mt-4 font-serif text-3xl text-navy-900">{site.phone}</p>
              </a>
              <a
                href={`mailto:${site.email}`}
                className="group bg-white p-8 transition-colors hover:bg-ivory"
              >
                <Eyebrow>Email</Eyebrow>
                <p className="mt-4 break-all font-serif text-2xl text-navy-900 sm:text-3xl">
                  {site.email}
                </p>
              </a>
              <div className="bg-white p-8">
                <Eyebrow>Office</Eyebrow>
                <address className="mt-4 font-serif text-2xl not-italic leading-snug text-navy-900">
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                </address>
                <p className="mt-4 text-sm text-muted">{site.hours}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="font-serif text-4xl font-medium text-navy-900">How we can help</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted">
              Let us know which of the following your inquiry relates to so we can connect you with
              the right member of our team.
            </p>
            <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
              {inquiryTypes.map((t) => (
                <li key={t.title} className="border-t border-line py-6">
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent(t.title)}`}
                    className="group block"
                  >
                    <h3 className="font-serif text-2xl font-medium text-navy-900 group-hover:text-navy-700">
                      {t.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{t.body}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
