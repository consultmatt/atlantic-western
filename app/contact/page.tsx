import type { Metadata } from "next"
import { Mail, Phone, Printer, MapPin } from "lucide-react"
import { site } from "@/lib/site"
import { PageHero } from "@/components/page-hero"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Atlantic Western in Wellington, Florida. Reach our team to discuss equestrian, commercial or land real estate — confidentially.",
}

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Get in Touch"
        title="Let's start a conversation"
        description="Whether you're buying, selling, financing or navigating a distressed situation, our principals will respond to you personally. Every inquiry is treated with discretion."
      />

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-2xl font-semibold text-foreground">Reach our office</h2>
            <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
              {site.legalName} is headquartered in the heart of Wellington's equestrian
              community.
            </p>

            <ul className="mt-8 flex flex-col gap-6">
              <ContactItem icon={MapPin} label="Office">
                {site.contact.addressLine1}
                <br />
                {site.contact.addressLine2}
              </ContactItem>
              <ContactItem icon={Phone} label="Phone">
                <a
                  href={`tel:${site.contact.phoneHref}`}
                  className="transition-colors hover:text-accent"
                >
                  {site.contact.phone}
                </a>
              </ContactItem>
              <ContactItem icon={Printer} label="Fax">
                {site.contact.fax}
              </ContactItem>
              <ContactItem icon={Mail} label="Email">
                <a
                  href={`mailto:${site.contact.email}`}
                  className="break-all transition-colors hover:text-accent"
                >
                  {site.contact.email}
                </a>
              </ContactItem>
            </ul>

            <div className="mt-10 overflow-hidden rounded-lg border border-border">
              <iframe
                title="Map to Atlantic Western office in Wellington, Florida"
                src="https://www.google.com/maps?q=3500+Fairlane+Farms+Road,+Wellington,+FL+33414&output=embed"
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="rounded-lg border border-border bg-card p-8 lg:p-10">
              <h2 className="font-serif text-2xl font-semibold text-foreground">Send us a message</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Fields marked with an asterisk are required.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

function ContactItem({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ElementType
  label: string
  children: React.ReactNode
}) {
  return (
    <li className="flex items-start gap-4">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        <p className="mt-1 leading-relaxed text-foreground">{children}</p>
      </div>
    </li>
  )
}
