"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";

export function DeleteButton({ endpoint, label = "Delete" }: { endpoint: string; label?: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(false);

  if (!confirming) return <button onClick={() => setConfirming(true)} className="text-red-400/80 hover:text-red-400" title={label}><Icon name="trash" size={16} /></button>;

  return (
    <span className="inline-flex items-center gap-2">
      <button disabled={busy} onClick={async () => {
        setBusy(true);
        const res = await fetch(endpoint, { method: "DELETE" });
        if (res.ok) { router.refresh(); setConfirming(false); }
        else setBusy(false);
      }} className="text-xs text-red-400">{busy ? "…" : "Confirm"}</button>
      <button onClick={() => setConfirming(false)} className="text-xs text-[#8f887c]">Cancel</button>
    </span>
  );
}
