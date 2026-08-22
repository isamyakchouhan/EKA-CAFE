import { InstagramIcon } from "./icons";
import Reveal from "./Reveal";
import Img from "./Img";
import { social, contact } from "@/data/cafe";

export default function Social() {
  const instagramLabel = "@" + contact.instagramHandle;

  return (
    <section className="relative overflow-hidden bg-cream py-20 sm:py-28">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal className="max-w-xl">
            <p className="overline-serif text-xs font-bold uppercase text-gold">{social.eyebrow}</p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-espresso sm:text-5xl">
              {social.title}
            </h2>
            <p className="mt-4 text-mocha">{social.tagline}</p>
          </Reveal>

          <Reveal delay={120}>
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Follow EKA on Instagram (${instagramLabel})`}
              className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-coffee to-mocha px-7 py-3.5 text-sm font-bold text-cream shadow-lg shadow-espresso/25 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl"
            >
              <InstagramIcon className="h-5 w-5 transition group-hover:scale-110" />
              Follow us on Instagram
            </a>
          </Reveal>
        </div>

        {/* instagram-style grid */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {social.images.map((src, i) => (
            <a
              key={src + i}
              href={contact.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Open EKA on Instagram"
              className="group relative block overflow-hidden rounded-2xl"
            >
              <Img
                src={src}
                alt={`EKA on Instagram ${i + 1}`}
                className="aspect-square"
                imgClassName="transition duration-500 scale-100 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-charcoal/55 opacity-0 backdrop-blur-[2px] transition duration-300 group-hover:opacity-100">
                <InstagramIcon className="h-6 w-6 text-cream" />
              </div>
            </a>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-espresso/50">
          Replace the handle in <code className="rounded bg-latte px-1.5 py-0.5 text-xs text-coffee">data/cafe.ts</code> —{" "}
          current placeholder: <span className="font-semibold text-mocha">{instagramLabel}</span>
        </p>
      </div>
    </section>
  );
}