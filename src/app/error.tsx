"use client";

import Link from "next/link";
import { Icon } from "@/components/icons";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="min-h-[70vh] grid place-items-center px-5 text-center marble">
      <div>
        <Icon name="sparkle" size={38} className="mx-auto text-[#d4af37]" />
        <span className="eyebrow mt-5">Something went wrong</span>
        <h1 className="section-title mt-4">A moment of <span className="gold-gradient">interruption.</span></h1>
        <p className="section-sub mx-auto mt-4">We couldn&apos;t load this page. Please try again — the boutique will be right back.</p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <button onClick={reset} className="gold-button">Try Again</button>
          <Link href="/" className="outline-button">Return Home</Link>
        </div>
      </div>
    </div>
  );
}
