import type { Metadata } from "next"
import { Mail, Phone, MapPin } from "lucide-react"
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

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-foreground">Office</h2>
            <div className="mt-8 space-y-6">
              <div className="flex gap-4">
                <MapPin className="mt-1 size-5 shrink-0 text-accent" />
                <div>
                  <p className="font-medium">{site.contact.addressLine1}</p>
                  <p className="text-muted-foreground">{site.contact.addressLine2}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Phone className="mt-1 size-5 shrink-0 text-accent" />
                <a href={`tel:${site.contact.phoneHref}`} className="hover:text-primary">
                  {site.contact.phone}
                </a>
              </div>
              <div className="flex gap-4">
                <Mail className="mt-1 size-5 shrink-0 text-accent" />
                <a href={`mailto:${site.contact.email}`} className="hover:text-primary">
                  {site.contact.email}
                </a>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  )
}
