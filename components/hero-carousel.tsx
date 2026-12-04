"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

export interface HeroSlide {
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
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [slides.length])

  if (!slides.length) return null
  const slide = slides[index]

  return (
    <div className="absolute inset-0">
      <Image
        src={slide.image}
        alt={slide.title}
        fill
        className="object-cover"
        priority
      />
    </div>
  )
}
