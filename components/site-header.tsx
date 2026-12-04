'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { mainNav, site } from '@/lib/site'
import { Wordmark } from '@/components/wordmark'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [mobileServices, setMobileServices] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  return (
    <header className="sticky top-0 z-50 border-b border-primary-foreground/10 bg-primary text-primary-foreground">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center" aria-label={`${site.name} home`}>
          <Wordmark inverted className="h-11" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {mainNav.map((item) => {
            const active = isActive(item.href)
            if (item.children) {
              return (
                <div key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    className={cn(
                      'flex items-center gap-1 text-sm font-medium tracking-wide transition-colors hover:text-accent',
                      active ? 'text-accent' : 'text-primary-foreground/80',
                    )}
                  >
                    {item.label}
                    <ChevronDown className="size-4 transition-transform group-hover:rotate-180" />
                  </Link>
                  <div className="invisible absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-4 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
                    <div className="overflow-hidden rounded-lg border border-border bg-card py-2 text-card-foreground shadow-xl">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={cn(
                            'block px-5 py-2.5 text-sm transition-colors hover:bg-secondary hover:text-primary',
                            child.href === '/equestrian-polo'
                              ? 'font-semibold text-primary'
                              : 'text-muted-foreground',
                          )}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'text-sm font-medium tracking-wide transition-colors hover:text-accent',
                  active ? 'text-accent' : 'text-primary-foreground/80',
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent/90 lg:inline-flex"
          >
            <Phone className="size-4" />
            Contact Us
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-md border border-primary-foreground/25 text-primary-foreground lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-primary-foreground/10 bg-primary lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6" aria-label="Mobile">
            {mainNav.map((item) =>
              item.children ? (
                <div key={item.href} className="border-b border-primary-foreground/10">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="flex-1 py-3 text-base font-medium text-primary-foreground/90 hover:text-accent"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setMobileServices((v) => !v)}
                      className="p-3 text-primary-foreground/70"
                      aria-label={mobileServices ? 'Collapse Services' : 'Expand Services'}
                      aria-expanded={mobileServices}
                    >
                      <ChevronDown
                        className={cn(
                          'size-5 transition-transform',
                          mobileServices && 'rotate-180',
                        )}
                      />
                    </button>
                  </div>
                  {mobileServices && (
                    <div className="pb-3 pl-4">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setOpen(false)}
                          className="block py-2 text-sm text-primary-foreground/75 hover:text-accent"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-primary-foreground/10 py-3 text-base font-medium text-primary-foreground/90 last:border-0 hover:text-accent"
                >
                  {item.label}
                </Link>
              ),
            )}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-foreground"
            >
              <Phone className="size-4" />
              Contact Us
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
