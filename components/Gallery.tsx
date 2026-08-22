"use client";

import { useEffect, useMemo, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import Img from "./Img";
import { gallery } from "@/data/cafe";

const aspectPattern = ["aspect-[3/4]", "aspect-square", "aspect-[4/3]", "aspect-[4/5]", "aspect-[5/4]", "aspect-[3/4]"];

export default function Gallery() {
  const [filter, setFilter] = useState("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items = useMemo(
    () => (filter === "all" ? gallery.items : gallery.items.filter((g) => g.cat === filter)),
    [filter]
  );

  const countFor = (catId: string) =>
    catId === "all"
      ? gallery.items.length
      : gallery.items.filter((g) => g.cat === catId).length;

  // close lightbox with Escape, lock scroll while open
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setLightbox((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, items.length]);

  const next = () => setLightbox((i) => (i === null ? i : (i + 1) % items.length));
  const prev = () => setLightbox((i) => (i === null ? i : (i - 1 + items.length) % items.length));

  return (
    <section id="gallery" className="relative overflow-hidden bg-cream py-20 sm:py-28 scroll-mt-20">
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[44rem] -translate-x-1/2 rounded-full bg-sand/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="overline-serif text-xs font-bold uppercase text-gold">{gallery.eyebrow}</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-espresso sm:text-5xl">
            {gallery.title}
          </h2>
          <p className="mt-4 text-mocha">A peek into the corners, plates and moments that make EKA special.</p>
        </Reveal>

        {/* filters */}
        <Reveal delay={80}>
          <div className="no-scrollbar mt-10 flex justify-start gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center">
            {gallery.categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                aria-pressed={filter === cat.id}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition duration-300 ${
                  filter === cat.id
                    ? "border-espresso bg-espresso text-cream"
                    : "border-espresso/15 bg-white/60 text-espresso/70 hover:border-espresso/40 hover:text-espresso"
                }`}
              >
                {cat.label}
                <span
                  className={`ml-2 inline-flex min-w-[1.4rem] items-center justify-center rounded-full px-1.5 py-0.5 text-[0.65rem] font-bold transition ${
                    filter === cat.id ? "bg-cream/20 text-cream" : "bg-espresso/8 text-espresso/60"
                  }`}
                >
                  {countFor(cat.id)}
                </span>
              </button>
            ))}
          </div>
        </Reveal>

        {/* masonry */}
        <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {items.map((g, i) => (
            <button
              key={`${g.caption}-${i}`}
              type="button"
              onClick={() => setLightbox(i)}
              className="group relative mb-5 block w-full break-inside-avoid overflow-hidden rounded-3xl text-left shadow-[var(--shadow-soft)] transition duration-300 hover:shadow-[var(--shadow-float)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              aria-label={`Open photo: ${g.caption}`}
            >
              <Img
                src={g.src}
                alt={g.caption}
                className={aspectPattern[i % aspectPattern.length]!}
                imgClassName="transition duration-500 scale-100 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 translate-y-3 p-5 text-cream opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="text-xs font-bold uppercase tracking-wider text-gold">View</p>
                <p className="mt-1 font-display text-lg">{g.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
{/* lightbox */}
      {lightbox !== null && items[lightbox] && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-charcoal/85 p-4 backdrop-blur-md anim-fade-down"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery preview"
          onClick={(e) => e.target === e.currentTarget && setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close preview"
            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 text-cream transition hover:bg-cream/25"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/10 text-cream transition hover:bg-cream/25 sm:left-6"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-cream/10 text-cream transition hover:bg-cream/25 sm:right-6"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          <figure className="anim-stamp flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-[1.75rem] bg-cream shadow-[var(--shadow-float)]">
            <Img
              src={items[lightbox].src}
              alt={items[lightbox].caption}
              className="max-h-[70vh] w-full"
              imgClassName="max-h-[70vh] w-full"
            />
            <figcaption className="flex items-center justify-between gap-3 border-t border-espresso/10 px-6 py-4 text-espresso">
              <div className="min-w-0">
                <p className="truncate font-display text-lg">{items[lightbox].caption}</p>
                <p className="mt-0.5 text-xs uppercase tracking-wider text-gold">
                  {gallery.categories.find((c) => c.id === items[lightbox].cat)?.label}
                </p>
              </div>
              <p className="shrink-0 rounded-full bg-latte px-3 py-1 text-xs font-semibold text-mocha">
                {lightbox + 1} / {items.length}
              </p>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}