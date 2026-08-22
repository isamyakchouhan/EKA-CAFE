import Reveal from "./Reveal";
import { DataIcon } from "./icons";
import { why } from "@/data/cafe";

export default function Why() {
  return (
    <section id="why" className="relative overflow-hidden bg-white/60 py-20 sm:py-28 scroll-mt-20">
      <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-sand/40 blur-3xl" />
      <div className="pointer-events-none absolute -left-28 bottom-0 h-72 w-72 rounded-full bg-toffee/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="overline-serif text-xs font-bold uppercase text-gold">{why.eyebrow}</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-espresso sm:text-5xl">
            {why.title}
          </h2>
          <p className="mt-4 text-mocha">
            Little details that turn coffee breaks into your favourite part of the day.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {why.features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 100}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-espresso/5 bg-latte/50 p-7 transition duration-300 hover:-translate-y-1.5 hover:bg-cream hover:shadow-[var(--shadow-soft)]">
                <span
                  className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gold/10 transition duration-300 group-hover:scale-125"
                  aria-hidden="true"
                />
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-espresso text-cream shadow-lg shadow-espresso/20 transition duration-300 group-hover:rotate-6 group-hover:bg-gold group-hover:text-espresso">
                  <DataIcon name={f.icon} className="h-7 w-7" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-espresso">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mocha">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}