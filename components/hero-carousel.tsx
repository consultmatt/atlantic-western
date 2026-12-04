"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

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

  if (!slides.length) return null

  return (
    <div className="absolute inset-0">
      {slides.map((slide, i) => (
        <Image
          key={slide.slug}
          src={slide.image || "/placeholder.svg"}
          alt={slide.title}
          fill
          className={`object-cover transition-opacity duration-1000 ${i === index ? "opacity-100" : "opacity-0"}`}
          priority={i === 0}
        />
      ))}
    </div>
  )
}
