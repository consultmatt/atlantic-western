"use client"

import { useState } from "react"

export function ExpandableBio({ bio }: { bio: string }) {
  const [open, setOpen] = useState(false)
  const short = bio.length > 180 ? bio.slice(0, 180) + "…" : bio

  return (
    <div className="mt-4">
      <p className="text-sm leading-relaxed text-muted-foreground">{open ? bio : short}</p>
      {bio.length > 180 && (
        <button onClick={() => setOpen(!open)} className="mt-2 text-sm font-semibold text-primary hover:text-accent">
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  )
}
