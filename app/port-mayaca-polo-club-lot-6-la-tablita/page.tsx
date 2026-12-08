import type { Metadata } from "next"
import Link from "next/link"
import { MapPin, ArrowLeft, Download } from "lucide-react"
import { ListingGallery, type GalleryImage } from "@/components/listing-gallery"
import { CtaBand } from "@/components/cta-band"

export const metadata: Metadata = {
  title: "Port Mayaca Polo Club – Lot 6 La Tablita",
  description:
    "One of 17 contiguous 20-acre parcels surrounding the Port Mayaca Polo Club, including exclusive club membership and amenities. Offered for sale by Atlantic Western.",
}

const gallery: GalleryImage[] = [
  { src: "/images/port-mayaca-lot-6-cover.png", caption: "Aerial view of Lot 6 and the surrounding Port Mayaca Polo Club" },
  { src: "/images/port-mayaca-lot-6-aerial-3-1.jpg", caption: "Aerial perspective of the improvements" },
  { src: "/images/port-mayaca-lot-6-drone-west-view.jpg", caption: "Drone view looking west toward Lake Okeechobee" },
  { src: "/images/port-mayaca-lot-6-entry-drive.jpg", caption: "Entry drive to the farm" },
  { src: "/images/port-mayaca-lot-6-eastern-barn.jpg", caption: "Eastern barn exterior" },
  { src: "/images/port-mayaca-lot-6-east-barn-alley.jpg", caption: "East barn center aisle" },
  { src: "/images/port-mayaca-lot-6-west-barn-alley.jpg", caption: "West barn center aisle" },
  { src: "/images/port-mayaca-lot-6-barn.jpg", caption: "Barn interior" },
  { src: "/images/port-mayaca-lot-6-tackroom.jpg", caption: "Tack room" },
  { src: "/images/port-mayaca-lot-6-grooms-breakroom-kitchenette.jpg", caption: "Grooms' break room and kitchenette" },
  { src: "/images/port-mayaca-lot-6-grooms-bedroom.jpg", caption: "Grooms' bedroom" },
  { src: "/images/port-mayaca-lot-6-grooms-bathroom.jpg", caption: "Grooms' bathroom" },
  { src: "/images/port-mayaca-lot-6-owners-suite-office.jpg", caption: "Owner's suite office" },
  { src: "/images/port-mayaca-lot-6-owners-lounge.jpg", caption: "Owner's lounge" },
  { src: "/images/port-mayaca-lot-6-owners-kitchen.jpg", caption: "Owner's kitchen" },
  { src: "/images/port-mayaca-lot-6-owners-bath.jpg", caption: "Owner's bath" },
  { src: "/images/port-mayaca-lot-6-plans-planta-casa-modif.jpg", caption: "House floor plan" },
  { src: "/images/port-mayaca-lot-6-pland-opcion3.jpg", caption: "Site plan" },
]

export default function PortMayacaPage() {
  return (
    <main>
      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <Link
          href="/equestrian-polo-agricultural-land"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to Equestrian Offerings
        </Link>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
              Available for Sale
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-foreground sm:text-4xl">
              Port Mayaca Polo Club – Lot 6 La Tablita
            </h1>
            <p className="mt-2 flex items-center gap-1.5 text-muted-foreground">
              <MapPin className="size-4 text-accent" />
              Port Mayaca, Martin County, Florida
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <p className="text-lg font-semibold text-primary">Call for Details</p>
            <a
              href="/reports/Port-Mayaca-Polo-Project-Brochure.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent/80"
            >
              <Download className="size-4" />
              Download PDF
            </a>
          </div>
        </div>

        <div className="mt-8">
          <ListingGallery images={gallery} />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-2xl font-semibold">Overview</h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              One of 17 contiguous 20-acre parcels surrounding the Port Mayaca Polo Club, including exclusive club membership and amenities. The property features two barns, owner's residence, and is offered turn-key with furniture, fixtures, and equipment.
            </p>
          </div>
          <aside>
            <div className="rounded-lg border border-border bg-card p-6">
              <h3 className="font-serif text-lg font-semibold">Property Details</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Acres</dt>
                  <dd className="font-medium">20 acres</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Status</dt>
                  <dd className="font-medium">Available</dd>
                </div>
              </dl>
              <Link
                href="/contact"
                className="mt-6 inline-flex w-full items-center justify-center rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                Request Information
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        eyebrow="Interested?"
        title="Request offering materials"
        description="Contact our team for current availability, financials, or to schedule a tour."
      />
    </main>
  )
}
