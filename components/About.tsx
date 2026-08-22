import Reveal from "./Reveal";
import Img from "./Img";
import { DataIcon, CoffeeIcon } from "./icons";
import { ArrowRight, Clock } from "lucide-react";
import { about, contact } from "@/data/cafe";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-cream py-20 sm:py-28 scroll-mt-20">
      {/* soft ambience blobs */}
      <div className="pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-sand/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-16 h-80 w-80 rounded-full bg-toffee/30 blur-3xl" />
      <div className="pointer-events-none absolute right-1/3 top-16 h-40 w-40 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* image side */}
          <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -left-6 -top-6 hidden h-full w-full rounded-[2.5rem] border-2 border-gold/30 sm:block" aria-hidden="true" />
            <Img
              src={about.image}
              alt="Inside EKA Café — warm seating and cozy corners"
              className="aspect-[4/5] rounded-[2.5rem] shadow-[var(--shadow-float)]"
            />
            {/* floating brand card */}
            <div className="anim-float-slow absolute -bottom-6 -right-3 rounded-2xl border border-espresso/10 bg-cream/90 px-5 py-4 shadow-[var(--shadow-soft)] backdrop-blur-md sm:-right-8">
              <p className="font-display text-2xl font-bold text-espresso">EKA</p>
              <p className="text-xs text-mocha">Welcome to your happy place</p>
            </div>
            {/* floating hours card */}
            <div
              className="anim-float absolute -left-4 top-8 hidden items-center gap-3 rounded-2xl border border-espresso/10 bg-white/90 px-4 py-3 shadow-[var(--shadow-soft)] backdrop-blur-md sm:flex sm:-left-8"
              style={{ animationDelay: "1.4s" }}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 text-gold">
                <Clock className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-bold text-espresso">Open Daily</p>
                <p className="text-[0.7rem] text-mocha">{contact.openingHours[0].hours}</p>
              </div>
            </div>
          </Reveal>

          {/* text side */}
          <div>
            <Reveal>
              <p className="overline-serif flex items-center gap-2.5 text-xs font-bold uppercase text-gold">
                <span className="h-px w-8 bg-gold" aria-hidden="true" />
                {about.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-espresso sm:text-5xl">
                {about.title}
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-mocha sm:text-lg">
                {about.paragraphs.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-8 flex flex-wrap gap-3">
                {about.stats.map((s) => (
                  <span
                    key={s}
                    className="inline-flex items-center gap-2 rounded-full border border-espresso/10 bg-latte/70 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-espresso"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          <Reveal delay={260}>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <a
                  href="#menu"
                  className="group inline-flex items-center gap-2 rounded-full bg-espresso px-7 py-3.5 text-sm font-bold text-cream shadow-lg shadow-espresso/25 transition duration-300 hover:-translate-y-0.5 hover:bg-charcoal"
                >
                  Explore the Menu
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <div className="flex items-center gap-2.5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 text-gold">
                    <CoffeeIcon className="h-5 w-5" />
                  </span>
                  <p className="text-sm italic text-mocha">— brewed with love, every single day</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* highlight cards */}
        <div className="mt-16 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {about.highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 90}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-espresso/5 bg-white/60 p-6 shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1.5 hover:border-gold/40 hover:bg-white hover:shadow-[var(--shadow-float)]">
                <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gold/10 transition duration-300 group-hover:scale-150" aria-hidden="true" />
                <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-gold/25 to-toffee/30 text-coffee transition duration-300 group-hover:scale-110 group-hover:from-gold/40">
                  <DataIcon name={h.icon} className="h-6 w-6" />
                </span>
                <h3 className="relative mt-4 font-display text-lg font-semibold text-espresso">{h.title}</h3>
                <p className="relative mt-1.5 text-sm leading-relaxed text-mocha">{h.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}