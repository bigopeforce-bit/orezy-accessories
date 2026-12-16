"use client";

import { useState } from "react";
import { Icon } from "./icons";
import type { Testimonial } from "@/lib/types";

export function Testimonials({ items }: { items: Testimonial[] }) {
  const [active, setActive] = useState(0);
  if (!items.length) return null;
  const item = items[active % items.length];

  return (
    <div className="max-w-3xl mx-auto text-center">
      <div className="flex justify-center gap-1 text-[#d4af37] mb-6">
        {Array.from({ length: 5 }).map((_, i) => <Icon key={i} name="star" size={17} fill="currentColor" />)}
      </div>
      <p className="font-serif text-2xl sm:text-3xl leading-relaxed text-[#efe6d3] min-h-[130px]">“{item.quote}”</p>
      <div className="mt-7 flex items-center justify-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-full border border-[rgba(212,175,55,.5)] font-serif text-[#d4af37]">{item.avatar || item.name[0]}</span>
        <div className="text-left">
          <p className="text-sm font-semibold text-[#f3e6c4]">{item.name}</p>
          <p className="text-xs text-[#8d8579]">{item.role}</p>
        </div>
      </div>
      <div className="flex justify-center gap-2 mt-8">
        {items.map((t, i) => (
          <button key={t.id} onClick={() => setActive(i)} aria-label={`Testimonial ${i + 1}`}
            className="h-[3px] w-8 transition" style={{ background: i === active ? "#d4af37" : "rgba(255,255,255,.2)" }} />
        ))}
      </div>
    </div>
  );
}
