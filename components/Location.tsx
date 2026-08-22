import { MapPin, Navigation, Phone, Clock } from "lucide-react";
import Reveal from "./Reveal";
import { contact } from "@/data/cafe";

const isPhoneReal = !/\+91\s*X/i.test(contact.phone);

export default function Location() {
  const telHref = `tel:${contact.phone.replace(/[^+\d]/g, "")}`;

  return (
    <section className="relative overflow-hidden bg-latte/50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
          {/* info */}
          <Reveal className="h-full">
            <p className="overline-serif text-xs font-bold uppercase text-gold">Find Us</p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-espresso sm:text-5xl">
              Find Us at EKA
            </h2>
            <div className="mt-6 space-y-4 rounded-3xl border border-espresso/5 bg-white/70 p-7 shadow-[var(--shadow-soft)]">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-coffee text-cream">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-espresso">Our Address</p>
                  <p className="mt-1 text-sm text-mocha">
                    {contact.addressLine1}
                    <br />
                    {contact.city}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-coffee text-cream">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-espresso">Opening Hours</p>
                  {contact.openingHours.map((o) => (
                    <p key={o.days} className="mt-1 text-sm text-mocha">
                      <span className="text-espresso/70">{o.days}:</span> {o.hours}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3.5">
              <a
                href={contact.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gold px-6 py-3.5 text-sm font-bold text-espresso shadow-lg shadow-gold/30 transition duration-300 hover:-translate-y-0.5 hover:bg-caramel"
              >
                <Navigation className="h-4 w-4" />
                Get Directions
              </a>
              {isPhoneReal ? (
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2.5 rounded-full border-2 border-espresso px-6 py-3.5 text-sm font-bold text-espresso transition duration-300 hover:bg-espresso hover:text-cream"
                >
                  <Phone className="h-4 w-4" />
                  Call EKA
                </a>
              ) : (
                <span
                  title="Add the café phone number in data/cafe.ts"
                  className="inline-flex cursor-not-allowed items-center gap-2.5 rounded-full border-2 border-espresso/30 px-6 py-3.5 text-sm font-bold text-espresso/50"
                >
                  <Phone className="h-4 w-4" />
                  Call EKA
                </span>
              )}
            </div>
            <p className="mt-3 text-xs text-espresso/50">
              Write the real phone &amp; hours into <code className="bg-latte px-1.5 py-0.5 rounded text-xs text-coffee">data/cafe.ts</code>.
            </p>
          </Reveal>

          {/* map */}
          <Reveal delay={120} className="min-h-[24rem]">
            <div className="relative overflow-hidden rounded-[2rem] shadow-[var(--shadow-float)]">
              <iframe
                title="Map to EKA Café, Bhilai"
                src={contact.mapEmbed}
                className="h-[26rem] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}