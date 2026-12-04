export type Status = "Active Offering" | "Sold" | "Off Market"
export type Category = "Equestrian" | "Land" | "Retail" | "Office" | "Industrial" | "Multifamily" | "Hospitality"

export const categories: Category[] = [
  "Equestrian",
  "Land",
  "Retail",
  "Office",
  "Industrial",
  "Multifamily",
  "Hospitality",
]

export interface Property {
  id: string
  slug: string
  title: string
  summary: string
  location: string
  category: Category
  status: Status
  price?: string
  size?: string
  images: { src: string; alt: string }[]
  highlights: string[]
  fullDescription: string[]
}

export const properties: Property[] = []

export function getPropertyBySlug(slug: string) {
  return properties.find((p) => p.slug === slug)
}

export function getRelatedProperties(property: Property) {
  return properties.filter((p) => p.slug !== property.slug).slice(0, 3)
}

export function getActiveOfferings() {
  return properties.filter((p) => p.status === "Active Offering")
}
