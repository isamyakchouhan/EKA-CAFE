"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import Img from "./Img";
import { menu } from "@/data/cafe";

export default function Menu() {
  const [activeId, setActiveId] = useState(menu.categories[0]?.id ?? "coffee");
  const active = menu.categories.find((c) => c.id === activeId) ?? menu.categories[0]!;

  return (
    <section id="menu" className="relative overflow-hidden bg-latte/60 py-20 sm:py-28 scroll-mt-20">
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-sand/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* heading */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="overline-serif text-xs font-bold uppercase text-gold">{menu.eyebrow}</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-espresso sm:text-5xl">
            {menu.title}
          </h2>
          <p className="mt-4 text-mocha">{menu.note}</p>
        </Reveal>

        {/* category tabs */}
        <Reveal delay={100}>
          <div
            role="tablist"
            aria-label="Menu categories"
            className="no-scrollbar mt-10 flex justify-start gap-2 overflow-x-auto pb-2 sm:justify-center"
          >
            {menu.categories.map((cat) => {
              const isActive = cat.id === activeId;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(cat.id)}
                  className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition duration-300 ${
                    isActive
                      ? "border-espresso bg-espresso text-cream shadow-lg shadow-espresso/25"
                      : "border-espresso/15 bg-white/50 text-espresso/70 hover:border-espresso/40 hover:text-espresso"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* active category headline + grid */}
        <div key={active.id} className="anim-fade-down mt-10">
          <p className="mb-6 flex items-center gap-3 font-display text-xl italic text-mocha">
            <span className="h-px w-10 bg-gold" />
            {active.tagline}
          </p>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {active.items.map((item, i) => (
              <article
                key={item.name}
                className="group overflow-hidden rounded-[1.75rem] bg-white shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-float)]"
              >
                <div className="relative overflow-hidden">
                  <Img
                    src={item.image}
                    alt={item.name}
                    className="aspect-[5/4]"
                    imgClassName="transition duration-500 group-hover:scale-110"
                  />
                  <span className="absolute right-3 top-3 rounded-full border border-white/60 bg-charcoal/55 px-3 py-1.5 text-xs font-bold text-cream backdrop-blur-md">
                    {item.price}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold text-espresso">{item.name}</h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-mocha">{item.desc}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gold transition group-hover:gap-3">
                    view menu
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* full menu CTA */}
        <Reveal className="mt-12 text-center">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2.5 rounded-full border-2 border-espresso px-8 py-3.5 text-sm font-bold text-espresso transition duration-300 hover:bg-espresso hover:text-cream"
          >
            View Full Menu
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <p className="mt-4 text-xs text-espresso/50">
            The complete menu is available at the café — prices update soon.
          </p>
        </Reveal>
      </div>
    </section>
  );
}