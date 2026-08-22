"use client";

import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { useBooking } from "./Booking";
import { promo, hero } from "@/data/cafe";

export default function Promo() {
  const { openBooking } = useBooking();

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      {/* backdrop */}
      <div className="absolute inset-0">
        <img src={hero.image} alt="" aria-hidden="true" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-charcoal/70" />
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse at center, rgba(199,154,78,0.22), transparent 65%)" }}
        />
      </div>

      <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="overline-serif text-xs font-bold uppercase tracking-[0.25em] text-gold">
            {promo.eyebrow}
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-cream sm:text-6xl">
            {promo.title}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
            {promo.text}
          </p>
          <div className="mt-10">
            <button
              type="button"
              onClick={openBooking}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gold px-9 py-4 text-sm font-bold uppercase tracking-wide text-espresso shadow-2xl shadow-gold/40 transition duration-300 hover:-translate-y-1 hover:bg-caramel"
            >
              Visit EKA
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}