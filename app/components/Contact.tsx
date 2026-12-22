"use client";
import { useState } from "react";
import emailjs from "@emailjs/browser";

type Status = { kind: "idle" | "sending" | "ok" | "error"; text?: string };

export default function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus({ kind: "sending" });
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        { from_name: data.get("name"), from_email: data.get("email"), message: data.get("message") },
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY! }
      );
      form.reset();
      setStatus({ kind: "ok", text: "Message sent. I'll reply by email." });
    } catch {
      setStatus({ kind: "error", text: "The message didn't send. Email me directly instead." });
    }
  }

  const field = "w-full rounded-lg border border-line bg-panel px-3 py-2 text-sm";
  return (
    <form onSubmit={onSubmit} className="grid max-w-lg gap-3">
      <label className="grid gap-1 text-sm text-mute">Name
        <input name="name" required className={field} autoComplete="name" />
      </label>
      <label className="grid gap-1 text-sm text-mute">Email
        <input name="email" type="email" required className={field} autoComplete="email" />
      </label>
      <label className="grid gap-1 text-sm text-mute">Message
        <textarea name="message" rows={5} required className={field} />
      </label>
      <button
        disabled={status.kind === "sending"}
        className="w-fit rounded-lg bg-kw px-4 py-2 text-sm font-medium text-white dark:text-bg disabled:opacity-60"
      >
        {status.kind === "sending" ? "Sending" : "Send message"}
      </button>
      <p role="status" className={`text-sm ${status.kind === "error" ? "text-red-500" : "text-ok"}`}>{status.text}</p>
    </form>
  );
}
