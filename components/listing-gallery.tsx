"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"

export type GalleryImage = {
  src: string
  caption: string
}

export function ListingGallery({ images }: { images: GalleryImage[] }) {
  const [index, setIndex] = useState(0)
  const count = images.length

  const go = useCallback(
    (next: number) => setIndex((next + count) % count),
    [count],
  )

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") go(index - 1)
      if (e.key === "ArrowRight") go(index + 1)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [index, go])

  const active = images[index]

  return (
    <div>
      <div
        className="relative aspect-[3/2] w-full overflow-hidden rounded-lg border border-border bg-muted"
        role="group"
        aria-roledescription="carousel"
        aria-label="Property photo gallery"
      >
        <Image
          key={active.src}
          src={active.src || "/placeholder.svg"}
          alt={active.caption}
          fill
          priority
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover"
        />

        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous photo"
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2 text-foreground shadow-md backdrop-blur transition-colors hover:bg-background"
        >
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next photo"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2 text-foreground shadow-md backdrop-blur transition-colors hover:bg-background"
        >
          <ChevronRight className="size-5" />
        </button>

        <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-gradient-to-t from-black/70 to-transparent px-4 pb-3 pt-10">
          <p className="text-pretty text-sm font-medium text-white">{active.caption}</p>
          <span className="shrink-0 rounded-full bg-black/50 px-2.5 py-1 text-xs font-semibold tabular-nums text-white">
            {index + 1} / {count}
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-8">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`View photo ${i + 1}: ${img.caption}`}
            aria-current={i === index}
            className={`relative aspect-[3/2] overflow-hidden rounded-md border transition-all ${
              i === index
                ? "border-accent ring-2 ring-accent"
                : "border-border opacity-70 hover:opacity-100"
            }`}
          >
            <Image
              src={img.src || "/placeholder.svg"}
              alt=""
              fill
              sizes="120px"
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  )
}
