"use server"

import { Resend } from "resend"

export type ContactState = {
  status: "idle" | "success" | "error"
  message: string
  errors?: Record<string, string>
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

const resend = new Resend(process.env.RESEND_API_KEY)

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

  try {
    await resend.emails.send({
      from: "Atlantic Western <onboarding@resend.dev>",
      to: "bscherer@atlantic-western.com",
      bcc: "info@consultmatt.com",
      replyTo: email,
      subject: `New inquiry from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : null,
        interest ? `Interest: ${interest}` : null,
        "",
        "Message:",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
    })
  } catch (err) {
    console.error("Failed to send contact email:", err)
    return {
      status: "error",
      message: "Something went wrong sending your message. Please try again or email us directly.",
    }
  }

  return {
    status: "success",
    message:
      "Thank you for reaching out. A member of our team will respond to you personally within one business day.",
  }
}
