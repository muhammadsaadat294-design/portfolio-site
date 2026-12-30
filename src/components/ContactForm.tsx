"use client";

import { useState, type FormEvent } from "react";
import { email } from "@/data/portfolio";
import { Icon } from "./Icon";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "pending" | "sent" | "failed" | "invalid" | "limited">("idle");
  const [draft, setDraft] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "pending") return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const name = String(data.name).trim();
    const message = String(data.message).trim();
    if (!name || !message) return setStatus("invalid");

    const subject = encodeURIComponent("Portfolio inquiry");
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${data.email}\n\n${message}`);
    const link = `mailto:${email}?subject=${subject}&body=${body}`;
    setDraft(link);
    setStatus("pending");
    try {
      const result = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (result.ok && (await result.json()).sent) {
        form.reset();
        setStatus("sent");
      } else if (result.status === 400) {
        setStatus("invalid");
      } else if (result.status === 429) {
        setStatus("limited");
      } else {
        setStatus("failed");
      }
    } catch {
      setStatus("failed");
    }
  }

  return (
    <form onSubmit={submit} method="post" action="/api/contact" aria-label="Contact form"
      onChange={() => { if (status !== "pending") setStatus("idle"); }}>
      <label>Your name
        <input name="name" placeholder="Full name" autoComplete="name" readOnly={status === "pending"} required maxLength={80} />
      </label>
      <label>Email address
        <input name="email" type="email" placeholder="you@example.com" autoComplete="email" readOnly={status === "pending"} required maxLength={254} />
      </label>
      <input type="text" hidden tabIndex={-1} name="website" autoComplete="off" aria-hidden="true" />
      <label>Message
        <textarea name="message" placeholder="What would you like to ask?" rows={5} readOnly={status === "pending"} required maxLength={3000} />
      </label>
      <p className="delivery-note">
        <a href="https://formsubmit.co/documentation" target="_blank" rel="noopener noreferrer">FormSubmit</a> emails me your details and keeps a copy for 30 days.
      </p>
      <button className="button primary" disabled={status === "pending"} type="submit">
        {status === "pending" ? "Sending…" : "Send message"}
        <Icon name="send" />
      </button>
      <p role="status" className={status === "sent" ? "" : "error"}>
        {status === "sent" && "Thanks! Your message has been sent."}
        {status === "invalid" && "Please check your name, email address and message."}
        {status === "limited" && "Too many messages. Please try again in 10 minutes."}
        {status === "failed" && (
          <>
            I couldn’t confirm delivery. Your message is still here.
            <br />
            <a href={draft}>Open your email app</a> and press Send to reach {email}.
          </>
        )}
      </p>
    </form>
  );
}
