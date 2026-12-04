"use server"

export type ContactState = {
  status: "idle" | "success" | "error"
  message: string
  errors?: Record<string, string>
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim()
  const email = String(formData.get("email") ?? "").trim()
  const phone = String(formData.get("phone") ?? "").trim()
  const interest = String(formData.get("interest") ?? "").trim()
  const message = String(formData.get("message") ?? "").trim()
  // Honeypot field — bots fill it, humans don't.
  const company = String(formData.get("company") ?? "").trim()

  const errors: Record<string, string> = {}
  if (!name) errors.name = "Please enter your name."
  if (!email) errors.email = "Please enter your email."
  else if (!isValidEmail(email)) errors.email = "Please enter a valid email address."
  if (!message || message.length < 10)
    errors.message = "Please share a few details (at least 10 characters)."

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Please correct the highlighted fields.", errors }
  }

  // Silently drop spam submissions.
  if (company) {
    return { status: "success", message: "Thank you — your message has been received." }
  }

  // In production, forward the inquiry to email/CRM here.
  console.log("[v0] New contact inquiry:", { name, email, phone, interest, message })

  return {
    status: "success",
    message:
      "Thank you for reaching out. A member of our team will respond to you personally within one business day.",
  }
}
