"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const statuses = ["pending", "confirmed", "processing", "shipped", "delivered", "completed", "cancelled"];

export function OrderStatusSelect({ id, status }: { id: number; status: string }) {
  const router = useRouter();
  const [value, setValue] = useState(status);
  const [busy, setBusy] = useState(false);

  async function change(next: string) {
    setValue(next); setBusy(true);
    await fetch(`/api/orders/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: next }) });
    setBusy(false); router.refresh();
  }

  return (
    <select value={value} disabled={busy} onChange={(e) => change(e.target.value)} className="bg-[#17171a] border border-[rgba(212,175,55,.3)] text-[#efe6d3] text-xs px-2 py-1.5 outline-none capitalize">
      {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
    </select>
  );
}
