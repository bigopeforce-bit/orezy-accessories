"use client";

import { useEffect, useState } from "react";
import { asset } from "@/lib/paths";

export function LoadingScreen() {
  const [hide, setHide] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setHide(true), 900);
    return () => window.clearTimeout(t);
  }, []);
  if (hide) return null;
  return (
    <div className="fixed inset-0 z-[300] grid place-items-center bg-[#08080a] transition-opacity duration-500">
      <div className="text-center">
        <img src={asset("/brand/orezy-logo.svg")} alt="OREZY Accessories" className="w-56 mx-auto shimmer" />
        <div className="mx-auto mt-7 h-px w-40 overflow-hidden bg-white/10">
          <div className="h-full w-1/2 animate-[shimmer_1.2s_infinite] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />
        </div>
        <p className="mt-4 text-[.6rem] tracking-[.35em] uppercase text-[#8a7c5b]">The OREZY Experience</p>
      </div>
    </div>
  );
}
