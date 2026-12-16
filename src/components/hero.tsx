"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Icon } from "./icons";
import type { Banner } from "@/lib/types";

export function Hero({ banners }: { banners: Banner[] }) {
  const [index, setIndex] = useState(0);
  const slides = banners.length ? banners : [];

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 7000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  if (!slides.length) return null;
  const slide = slides[index % slides.length];

  return (
    <section className="hero marble" aria-label="Featured collection">
      <img key={slide.image} src={slide.image} alt="" className="hero-bg" />
      <div className="hero-overlay" />
      <div className="container-max hero-inner w-full">
        <div key={slide.id} className="reveal">
          <span className="eyebrow">{slide.eyebrow}</span>
          <h1 className="hero-title">
            <span className="gold-gradient">{slide.title}</span>
          </h1>
          <p className="hero-sub">{slide.subtitle}</p>
          <div className="hero-actions">
            <Link href={slide.ctaHref || "/shop"} className="gold-button">
              {slide.ctaLabel || "Shop Now"} <Icon name="arrow" size={15} />
            </Link>
            <Link href="/shop#categories" className="outline-button">Explore Collections</Link>
          </div>
        </div>
      </div>

      {slide.image && (
        <div className="hero-thumb hidden lg:block">
          <img src={slide.image} alt="Featured OREZY accessories" />
        </div>
      )}

      {slides.length > 1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3">
          {slides.map((s, i) => (
            <button
              key={s.id}
              aria-label={`Slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className="h-[3px] transition-all duration-500"
              style={{ width: i === index ? 44 : 16, background: i === index ? "#d4af37" : "rgba(255,255,255,.35)" }}
            />
          ))}
        </div>
      )}
    </section>
  );
}
