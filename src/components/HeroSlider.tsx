"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import type { HeroSlide } from "@/types/cms";

interface HeroSliderProps {
  slides: HeroSlide[];
}

export function HeroSlider({ slides }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = slides[activeIndex] ?? slides[0];

  if (!current) return null;

  const prevSlide = () =>
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () =>
    setActiveIndex((prev) => (prev + 1) % slides.length);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white">
      {/* Subtle geometric background accents */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-amber-400/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20 lg:px-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/15 px-3.5 py-1.5 text-xs font-semibold text-amber-200">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{current.badge}</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl leading-tight">
            {current.title}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-blue-100 sm:text-lg">
            {current.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={current.ctaHref}
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-sm transition hover:bg-amber-300"
            >
              <span>{current.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            {current.secondaryCtaLabel && current.secondaryCtaHref && (
              <Link
                href={current.secondaryCtaHref}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
              >
                {current.secondaryCtaLabel}
              </Link>
            )}
          </div>

          {slides.length > 1 && (
            <div className="flex items-center gap-3 pt-3">
              <button
                type="button"
                onClick={prevSlide}
                className="rounded-lg border border-white/20 bg-white/10 p-2 text-white transition hover:bg-white/20"
                aria-label="Slide sebelumnya"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-2">
                {slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Pilih slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeIndex
                        ? "w-8 bg-amber-400"
                        : "w-2 bg-white/35 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={nextSlide}
                className="rounded-lg border border-white/20 bg-white/10 p-2 text-white transition hover:bg-white/20"
                aria-label="Slide berikutnya"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-2 shadow-2xl backdrop-blur-xs">
            <img
              src={current.imageUrl}
              alt={current.title}
              className="aspect-[16/10] w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
