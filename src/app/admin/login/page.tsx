"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icons";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) { const d = await res.json(); setError(d.error ?? "Sign-in failed"); return; }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Could not sign in. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen grid place-items-center marble px-5 py-14">
      <div className="w-full max-w-md">
        <img src="/brand/orezy-logo.svg" alt="OREZY Accessories" className="mx-auto h-20" />
        <div className="mt-9 border border-[rgba(212,175,55,.3)] bg-[#101013] p-8 sm:p-10">
          <span className="eyebrow">Private Access</span>
          <h1 className="font-serif text-3xl mt-4 mb-2">Administrator Sign In</h1>
          <p className="text-sm text-[#8f887c] mb-8">Manage the OREZY boutique, products and orders.</p>
          <form onSubmit={submit} className="space-y-5">
            <div className="field"><label htmlFor="email">Email address</label><input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@orezyaccessories.com" /></div>
            <div className="field"><label htmlFor="password">Password</label><input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••••" /></div>
            {error && <p className="text-xs text-red-400">{error}</p>}
            <button className="gold-button block w-full" disabled={busy}><Icon name="user" size={16} /> {busy ? "Signing in…" : "Sign In"}</button>
          </form>
          <p className="text-[.65rem] text-[#6f6a62] mt-6 text-center leading-5">Default credentials are set from ADMIN_EMAIL and ADMIN_PASSWORD environment variables. You can change your password in Site Settings.</p>
        </div>
        <Link href="/" className="block text-center text-xs text-[#9a9387] hover:text-[#d4af37] mt-6">← Back to the boutique</Link>
      </div>
    </div>
  );
}
