"use client";

import { useState } from "react";
import { Icon } from "./icons";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error();
      setState("done");
      setEmail("");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return <p className="flex items-center gap-2 text-sm text-[#e7cd86]"><Icon name="check" size={18} /> You&apos;re on the list. Welcome to OREZY.</p>;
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
      <button className="gold-button small" disabled={state === "loading"}>
        {state === "loading" ? "Joining…" : "Subscribe"} <Icon name="arrow" size={14} />
      </button>
      {state === "error" && <span className="text-xs text-red-400 col-span-full">Something went wrong. Please try again.</span>}
    </form>
  );
}
