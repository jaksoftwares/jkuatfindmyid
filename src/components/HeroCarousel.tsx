"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type HeroSlide = {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  imageUrl: string;
};

const slides: HeroSlide[] = [
  {
    id: "core",
    badge: "JKUAT Central Lost & Found",
    title: "FindMyID – JKUAT Central Lost & Found",
    subtitle:
      "Recover your lost identification cards, official documents, and other valuable items quickly and securely.",
    imageUrl:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "process",
    badge: "JKUSA Managed Process",
    title: "A clear, accountable recovery workflow",
    subtitle:
      "Items are received at the JKUSA office, registered, and published so you can track and claim them transparently.",
    imageUrl:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "benefit",
    badge: "Student Welfare & Efficiency",
    title: "Reduce stress and replacement costs",
    subtitle:
      "Avoid long queues and repeated replacements by checking centrally for your lost items first.",
    imageUrl:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1400&q=80",
  },
];

const SLIDE_INTERVAL_MS = 9000;

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  const active = slides[activeIndex];

  return (
    <section className="relative w-full overflow-hidden bg-slate-950 text-slate-50">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40 sm:opacity-50 md:opacity-60"
          style={{ backgroundImage: `url(${active.imageUrl})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/85 via-slate-950/80 to-slate-950/95" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="space-y-6 sm:space-y-7">
          <p className="inline-flex items-center rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-200 ring-1 ring-emerald-400/30">
            {active.badge}
          </p>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white">
            {active.title}
          </h1>
          <p className="max-w-xl text-sm sm:text-base text-slate-200/90">
            {active.subtitle}
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/search"
              className="inline-flex items-center justify-center rounded-full bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-sm hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              Search Lost Items
            </Link>
            <Link
              href="#how-it-works"
              className="inline-flex items-center justify-center rounded-full border border-emerald-300/60 bg-transparent px-5 py-2.5 text-sm font-semibold text-emerald-100 hover:bg-emerald-500/10"
            >
              How It Works
            </Link>
          </div>

          <div className="mt-4 grid gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-5 text-[11px] sm:text-xs text-slate-200/90">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-50">Central collection:</span>
              <span>JKUSA Offices, JKUAT Main Campus (Juja)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-50">Fees &amp; incentives:</span>
              <span>
                KES 200 recovery fee per item. Finder reward: KES 50 coupon per
                approved item.
              </span>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex items-center gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={
                    "h-1.5 rounded-full transition-all " +
                    (index === activeIndex
                      ? "w-8 bg-emerald-400 shadow-[0_0_0_1px_rgba(52,211,153,0.5)]"
                      : "w-3 bg-slate-600/70 hover:bg-slate-400")
                  }
                  aria-label={`Show slide ${index + 1}`}
                />
              ))}
            </div>
            <span className="text-[11px] text-slate-300">
              {activeIndex + 1} / {slides.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}


