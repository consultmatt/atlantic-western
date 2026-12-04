"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

type ExpandableBioProps = {
  intro: string
  paragraphs?: string[]
}

export function ExpandableBio({ intro, paragraphs = [] }: ExpandableBioProps) {
  const [expanded, setExpanded] = useState(false)
  const hasMore = paragraphs.length > 0

  return (
    <div>
      <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{intro}</p>

      {hasMore && (
        <div
          id="brad-full-bio"
          className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
            expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
          }`}
        >
          <div className="overflow-hidden">
            <div className="mt-4 flex flex-col gap-4">
              {paragraphs.map((para, i) => (
                <p key={i} className="text-pretty text-lg leading-relaxed text-muted-foreground">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}

      {hasMore && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-controls="brad-full-bio"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-accent"
        >
          {expanded ? "Read less" : "Read full bio"}
          <ChevronDown
            className={`size-4 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
          />
        </button>
      )}
    </div>
  )
}
