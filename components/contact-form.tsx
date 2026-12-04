"use client"

import { useState } from "react"

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className="rounded-lg border border-border bg-card p-8 text-center">
        <p className="font-serif text-xl font-semibold">Thank you</p>
        <p className="mt-2 text-muted-foreground">We'll be in touch shortly.</p>
      </div>
    )
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setSubmitted(true)
      }}
      className="space-y-5"
    >
      <div>
        <label className="text-sm font-medium">Name</label>
        <input required className="mt-1 w-full rounded-md border border-border px-3 py-2" />
      </div>
      <div>
        <label className="text-sm font-medium">Email</label>
        <input type="email" required className="mt-1 w-full rounded-md border border-border px-3 py-2" />
      </div>
      <div>
        <label className="text-sm font-medium">Message</label>
        <textarea required rows={5} className="mt-1 w-full rounded-md border border-border px-3 py-2" />
      </div>
      <button type="submit" className="rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
        Send Message
      </button>
    </form>
  )
}
