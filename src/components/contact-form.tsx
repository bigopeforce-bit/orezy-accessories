"use client";

import { useState } from "react";
import { Icon } from "./icons";
import { waLink } from "@/lib/utils";

export function ContactForm({ whatsapp }: { whatsapp: string }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const text = [
      "*OREZY ACCESSORIES — ENQUIRY*",
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.phone ? `Phone: ${form.phone}` : "",
      form.subject ? `Subject: ${form.subject}` : "",
      "",
      form.message,
    ].filter(Boolean).join("\n");
    window.open(waLink(whatsapp, text), "_blank", "noopener,noreferrer");
    setSent(true);
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  }

  if (sent) {
    return (
      <div className="border border-[rgba(212,175,55,.4)] p-10 text-center">
        <Icon name="check" size={32} className="mx-auto text-[#d4af37]" />
        <h3 className="font-serif text-3xl mt-4">Your message is ready.</h3>
        <p className="text-sm text-[#9f978b] mt-3">Press send in the WhatsApp conversation that opened to reach the boutique.</p>
        <button onClick={() => setSent(false)} className="outline-button small mt-6">Write another message</button>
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
      <p className="text-xs text-[#8d8579]">This opens WhatsApp with your message ready to send — the boutique receives it when you press send.</p>
      <button className="gold-button"><Icon name="whatsapp" size={16} /> Open message in WhatsApp</button>
    </form>
  );
}
