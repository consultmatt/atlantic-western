"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

export type HeroSlide = {
  slug: string
  title: string
  location: string
  value?: string
  image: string
}

export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (slides.length <= 1) return
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(id)
  }, [slides.length])

  const active = slides[index]

  return (
    <>
      {slides.map((slide, i) => (
        <Image
          key={slide.slug}
          src={slide.image || "/placeholder.svg"}
          alt={slide.title}
          fill
          priority={i === 0}
          className={`object-cover transition-opacity duration-1000 ease-in-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto flex max-w-7xl items-end justify-between px-6 pb-6 lg:px-8 lg:pb-8">
          <Link
            href={`/experience/${active.slug}`}
            className="pointer-events-auto group max-w-sm rounded-lg border border-primary-foreground/20 bg-primary/40 px-4 py-3 backdrop-blur-md transition-colors hover:bg-primary/55"
          >
            <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
              Featured Transaction
              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </p>
            <p className="mt-1 text-pretty font-serif text-sm font-semibold leading-snug text-primary-foreground">
              {active.title}
            </p>
            <p className="mt-0.5 text-xs text-primary-foreground/70">
              {active.location}
              {active.value ? ` · ${active.value}` : ""}
            </p>
          </Link>

          <div className="pointer-events-auto flex items-center gap-2">
            {slides.map((slide, i) => (
              <button
                key={slide.slug}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show ${slide.title}`}
                aria-current={i === index}
                className={`h-1.5 rounded-full transition-all ${
                  i === index
                    ? "w-8 bg-accent"
                    : "w-4 bg-primary-foreground/40 hover:bg-primary-foreground/70"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
