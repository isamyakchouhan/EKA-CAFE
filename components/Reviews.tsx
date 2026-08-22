import { Star, Quote } from "lucide-react";
import Reveal from "./Reveal";
import { reviews } from "@/data/cafe";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${i < count ? "text-gold" : "text-espresso/15"}`}
          fill={i < count ? "currentColor" : "none"}
        />
      ))}
    </div>
  );
}

/** Simple initials avatar for placeholder guest photos. */
function Avatar({ name }: { name: string }) {
  const initials = name
    .replace(/[^a-zA-Z ]/g, "")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-coffee to-mocha text-sm font-bold text-cream">
      {initials}
    </span>
  );
}

export default function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-latte/60 py-20 sm:py-28 scroll-mt-20">
      <div className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-toffee/30 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-16 h-72 w-72 rounded-full bg-sand/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="overline-serif flex items-center justify-center gap-2.5 text-xs font-bold uppercase text-gold">
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            {reviews.eyebrow}
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-espresso sm:text-5xl">{reviews.title}</h2>
          <p className="mt-4 text-mocha">Honest words from the people who call EKA their happy place.</p>
        </Reveal>

        {/* rating summary */}
        <Reveal delay={80}>
          <div className="mx-auto mt-10 grid max-w-3xl items-center gap-6 rounded-[2rem] border border-espresso/5 bg-charcoal p-7 text-cream shadow-[var(--shadow-soft)] sm:grid-cols-[auto_1px_1fr] sm:p-8">
            <div className="flex items-center gap-4">
              <p className="font-display text-6xl font-semibold leading-none text-gradient-gold">{reviews.summary}</p>
              <div>
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-gold" fill="currentColor" />
                  ))}
                </div>
                <p className="mt-1.5 text-xs text-cream/70">{reviews.summaryText}</p>
              </div>
            </div>
            <span className="hidden h-12 w-px bg-cream/15 sm:block" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-cream/80">
              Loved by regulars, date-night couples, students and freelancers — one cozy corner, a
              thousand good conversations.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {reviews.items.map((r, i) => (
            <Reveal key={r.name} delay={(i % 2) * 100}>
              <figure className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] border border-espresso/5 bg-white/80 p-7 shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[var(--shadow-float)]">
                <Quote className="pointer-events-none absolute right-6 top-6 h-10 w-10 text-gold/15 transition duration-300 group-hover:scale-110 group-hover:text-gold/25" aria-hidden="true" />
                <div>
                  <Stars count={r.rating} />
                  <blockquote className="mt-4 font-display text-lg italic leading-relaxed text-espresso">
                    “{r.quote}”
                  </blockquote>
                </div>
                <figcaption className="relative mt-6 flex items-center gap-3.5">
                  <span className="rounded-full ring-2 ring-gold/40 ring-offset-2 ring-offset-transparent">
                    <Avatar name={r.name} />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-espresso">{r.name}</p>
                    <p className="text-xs text-mocha">{r.meta}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}