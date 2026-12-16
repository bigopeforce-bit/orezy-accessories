"use client";

import { useState } from "react";
import { Icon } from "./icons";

export function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error();
      setState("done");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div className="border border-[rgba(212,175,55,.4)] p-10 text-center">
        <Icon name="check" size={32} className="mx-auto text-[#d4af37]" />
        <h3 className="font-serif text-3xl mt-4">Message received.</h3>
        <p className="text-sm text-[#9f978b] mt-3">Thank you for reaching out. We&apos;ll be in touch shortly.</p>
        <button onClick={() => setState("idle")} className="outline-button small mt-6">Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="field"><label htmlFor="c-name">Full name *</label><input id="c-name" required value={form.name} onChange={update("name")} placeholder="Your name" /></div>
        <div className="field"><label htmlFor="c-email">Email address *</label><input id="c-email" required type="email" value={form.email} onChange={update("email")} placeholder="you@example.com" /></div>
        <div className="field"><label htmlFor="c-phone">Phone / WhatsApp</label><input id="c-phone" value={form.phone} onChange={update("phone")} placeholder="+234…" /></div>
        <div className="field"><label htmlFor="c-subject">Subject</label><input id="c-subject" value={form.subject} onChange={update("subject")} placeholder="What is this about?" /></div>
      </div>
      <div className="field"><label htmlFor="c-message">Your message *</label><textarea id="c-message" required value={form.message} onChange={update("message")} placeholder="Tell us how we can help…" /></div>
      {state === "error" && <p className="text-xs text-red-400">Something went wrong. Please try again or contact us on WhatsApp.</p>}
      <button className="gold-button" disabled={state === "loading"}><Icon name="message" size={16} /> {state === "loading" ? "Sending…" : "Send Message"}</button>
    </form>
  );
}
