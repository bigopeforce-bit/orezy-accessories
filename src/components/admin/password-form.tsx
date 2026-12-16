"use client";

import { useState } from "react";
import { Icon } from "@/components/icons";

export function PasswordForm() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [message, setMessage] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMessage("");
    const res = await fetch("/api/auth/password", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ current, next }) });
    const data = await res.json();
    setMessage(res.ok ? "Password updated." : data.error ?? "Could not update password.");
    if (res.ok) { setCurrent(""); setNext(""); }
  }

  return (
    <form onSubmit={submit} className="admin-card max-w-xl mt-6">
      <h2 className="font-serif text-2xl mb-2">Change Password</h2>
      <p className="text-xs text-[#8f887c] mb-5">Keep your administrator access private.</p>
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="field"><label>Current password</label><input type="password" required value={current} onChange={(e) => setCurrent(e.target.value)} /></div>
        <div className="field"><label>New password (8+ characters)</label><input type="password" required minLength={8} value={next} onChange={(e) => setNext(e.target.value)} /></div>
      </div>
      {message && <p className="text-xs text-[#e7cd86] mt-4">{message}</p>}
      <button className="outline-button small mt-5"><Icon name="shield" size={15} /> Update Password</button>
    </form>
  );
}
