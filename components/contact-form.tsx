"use client"

import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { CheckCircle2, Send } from "lucide-react"
import { submitContact, type ContactState } from "@/app/contact/actions"
import { cn } from "@/lib/utils"

const initialState: ContactState = { status: "idle", message: "" }

const interests = [
  "Equestrian & Polo Properties",
  "Buying an Asset",
  "Selling an Asset",
  "Financing & Advisory",
  "Receivership / Workout",
  "General Inquiry",
]

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
    >
      <Send className="size-4" />
      {pending ? "Sending…" : "Send Message"}
    </button>
  )
}

export function ContactForm() {
  const [state, formAction] = useActionState(submitContact, initialState)

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center rounded-lg border border-border bg-card p-10 text-center">
        <CheckCircle2 className="size-12 text-accent" aria-hidden="true" />
        <h2 className="mt-4 font-serif text-2xl font-semibold text-foreground">Message received</h2>
        <p className="mt-3 max-w-md text-pretty leading-relaxed text-muted-foreground">
          {state.message}
        </p>
      </div>
    )
  }

  return (
    <form action={formAction} className="flex flex-col gap-5" noValidate>
      {state.status === "error" && !state.errors && (
        <p className="rounded-md bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {state.message}
        </p>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" required error={state.errors?.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            className={inputClass(!!state.errors?.name)}
          />
        </Field>
        <Field label="Email" name="email" required error={state.errors?.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={inputClass(!!state.errors?.email)}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone" name="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={inputClass(false)}
          />
        </Field>
        <Field label="I'm interested in" name="interest">
          <select id="interest" name="interest" className={inputClass(false)} defaultValue="">
            <option value="" disabled>
              Select an option
            </option>
            {interests.map((i) => (
              <option key={i} value={i}>
                {i}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="How can we help?" name="message" required error={state.errors?.message}>
        <textarea
          id="message"
          name="message"
          rows={5}
          className={cn(inputClass(!!state.errors?.message), "resize-y")}
        />
      </Field>

      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <SubmitButton />
      </div>
    </form>
  )
}

function Field({
  label,
  name,
  required,
  error,
  children,
}: {
  label: string
  name: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-sm font-medium text-foreground">
        {label}
        {required && <span className="ml-0.5 text-accent">*</span>}
      </label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}

function inputClass(hasError: boolean) {
  return cn(
    "w-full rounded-md border bg-background px-3.5 py-2.5 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-accent focus:ring-2 focus:ring-accent/30",
    hasError ? "border-destructive" : "border-border",
  )
}
