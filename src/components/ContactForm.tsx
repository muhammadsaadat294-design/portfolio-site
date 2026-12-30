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
    if (!name || !message || data._honey || !form.checkValidity()) return setStatus("invalid");

    const subject = encodeURIComponent("Portfolio inquiry");
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${data.email}\n\n${message}`);
    const link = `mailto:${email}?subject=${subject}&body=${body}`;
    setDraft(link);
    setStatus("pending");
    try {
      const result = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        referrerPolicy: "origin",
        body: JSON.stringify({
          name,
          email: String(data.email).trim(),
          message,
          _subject: `Portfolio inquiry from ${name}`,
          _url: "https://muhammadsaadat.vercel.app/",
        }),
        signal: AbortSignal.timeout(20000),
      });
      // A 200 can also be an activation request. Only reset on explicit acceptance.
      const receipt = await result.json().catch(() => null);
      if (result.ok && (receipt?.success === true || receipt?.success === "true")) {
        form.reset();
        setDraft("");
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
    <form onSubmit={submit} method="post" action={`https://formsubmit.co/${email}`} aria-label="Contact form"
      onChange={() => { if (status !== "pending") setStatus("idle"); }}>
      <label>Your name
        <input name="name" placeholder="Full name" autoComplete="name" readOnly={status === "pending"} required maxLength={80} />
      </label>
      <label>Email address
        <input name="email" type="email" placeholder="you@example.com" autoComplete="email" readOnly={status === "pending"} required maxLength={254} />
      </label>
      <input type="text" hidden tabIndex={-1} name="_honey" autoComplete="off" aria-hidden="true" />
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
        {status === "limited" && "Too many messages. Please try again later."}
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
