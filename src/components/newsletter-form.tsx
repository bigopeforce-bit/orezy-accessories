"use client";

import { useState } from "react";
import { Icon } from "./icons";
import { waLink } from "@/lib/utils";

export function NewsletterForm({ whatsapp }: { whatsapp: string }) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    window.open(waLink(whatsapp, `Hello OREZY, please add ${email} to the OREZY Circle.`), "_blank", "noopener,noreferrer");
    setDone(true);
    setEmail("");
  }

  if (done) {
    return <p className="flex items-center gap-2 text-sm text-[#e7cd86]"><Icon name="check" size={18} /> Your request is ready in WhatsApp — press send to join the circle.</p>;
  }

  return (
    <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3 max-w-md">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email address"
        className="flex-1 bg-transparent border-b border-[rgba(212,175,55,.4)] py-3 text-sm outline-none focus:border-[#d4af37] placeholder:text-[#6f6a62]"
      />
      <button className="gold-button small">Subscribe <Icon name="arrow" size={14} /></button>
    </form>
  );
}
