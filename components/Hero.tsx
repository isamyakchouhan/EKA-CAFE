"use client";

import { ArrowRight, ArrowDown, MapPin, Star } from "lucide-react";
import { useBooking } from "./Booking";
import { hero, contact } from "@/data/cafe";

export default function Hero() {
  const { openBooking } = useBooking();

  return (
    <section id="home" className="relative flex min-h-svh items-center overflow-hidden text-cream">
      {/* backdrop */}
      <div className="absolute inset-0">
        <img
          src={hero.image}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-charcoal/70 to-transparent" />
      </div>

      {/* content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-28 pt-32 sm:px-8 sm:pb-24">
        <div className="max-w-2xl">
          <p className="anim-fade-down inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sand backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            {hero.eyebrow}
          </p>

          <h1 className="anim-fade-down mt-6 font-display text-[3rem] font-semibold leading-[1.05] sm:text-7xl lg:text-[5.2rem]" style={{ animationDelay: "120ms" }}>
            {hero.titleLine1}
            <br />
            <span className="italic text-latte">{hero.titleLine2}</span>
            <br />
            <span className="text-gradient-gold">{hero.titleLine3}</span>
          </h1>

          <p className="anim-fade-down mt-6 max-w-md text-base leading-relaxed text-cream/80 sm:text-lg" style={{ animationDelay: "240ms" }}>
            {hero.subTitle}
          </p>

          <div className="anim-fade-down mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "360ms" }}>
            <a
              href="#menu"
              className="group inline-flex items-center gap-2 rounded-full bg-cream px-7 py-3.5 text-sm font-bold text-espresso shadow-xl shadow-charcoal/40 transition duration-300 hover:-translate-y-0.5 hover:bg-white"
            >
              Explore Menu
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <button
              type="button"
              onClick={openBooking}
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-espresso shadow-xl shadow-gold/40 transition duration-300 hover:-translate-y-0.5 hover:bg-caramel"
            >
              Book a Table
            </button>
          </div>

          {/* location indicator */}
          <p className="anim-fade-down mt-10 inline-flex max-w-full items-center gap-2 rounded-2xl border border-cream/15 bg-charcoal/45 px-4 py-3 text-sm text-cream/85 backdrop-blur-md" style={{ animationDelay: "480ms" }}>
            <MapPin className="h-4 w-4 shrink-0 text-gold" />
            <span className="truncate">{contact.addressLine1}, {contact.city}</span>
          </p>
        </div>

        {/* floating sentiment card (desktop) */}
        <div className="anim-float absolute right-10 top-1/2 hidden -translate-y-1/2 rounded-3xl border border-cream/15 bg-cream/10 p-5 shadow-2xl backdrop-blur-xl xl:block">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/20 text-gold">
              <Star className="h-5 w-5" fill="currentColor" />
            </span>
            <div>
              <p className="text-sm font-bold text-cream">4.9 Guest Rating</p>
              <p className="text-xs text-cream/70">Fresh brew · warm corners</p>
            </div>
          </div>
        </div>
      </div>

      {/* scroll cue */}
      <a
        href="#about"
        aria-label="Scroll down to learn more"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-cream/70 transition hover:text-cream"
      >
        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em]">Scroll</span>
        <span className="anim-float flex h-9 w-9 items-center justify-center rounded-full border border-cream/25 bg-cream/10 backdrop-blur-md">
          <ArrowDown className="h-4 w-4" />
        </span>
      </a>
    </section>
  );
}