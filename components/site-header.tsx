"use client"

import Link from "next/link"
import { useState } from "react"
import { mainNav, site } from "@/lib/site"

export function SiteHeader() {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="font-serif text-xl font-semibold text-primary">
          {site.name}
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
          {mainNav.map((item) => (
            <div
              key={item.href}
              className="relative"
              onMouseEnter={() => item.children && setOpen(item.href)}
              onMouseLeave={() => setOpen(null)}
            >
              <Link href={item.href} className="hover:text-primary">
                {item.label}
              </Link>
              {item.children && open === item.href && (
                <div className="absolute left-0 top-full z-50 mt-2 min-w-[240px] rounded-md border border-border bg-background p-2 shadow-lg">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block rounded px-3 py-2 text-sm hover:bg-secondary"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link href="/contact" className="rounded-md bg-primary px-4 py-2 text-primary-foreground hover:bg-primary/90">
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  )
}
