import { ArrowUp, MapPin } from "lucide-react";
import { CoffeeIcon, InstagramIcon, FacebookIcon, GoogleMapsIcon } from "./icons";
import { brand, navLinks, contact, year } from "@/data/cafe";

const socials = [
  { label: "Instagram", href: contact.instagramUrl, Icon: InstagramIcon },
  { label: "Facebook", href: contact.instagramUrl, Icon: FacebookIcon },
  { label: "Google Maps", href: contact.directionsUrl, Icon: GoogleMapsIcon },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-charcoal text-cream">
      <div
        className="absolute inset-0 opacity-40"
        style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(199,154,78,0.18), transparent 60%)" }}
      />
      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* brand */}
          <div>
            <a href="#home" className="flex items-center gap-3" aria-label="Back to top of EKA homepage">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold">
                <CoffeeIcon className="h-6 w-6" />
              </span>
              <span className="font-display text-3xl font-semibold tracking-[0.16em]">
                {brand.name.toUpperCase()}
              </span>
            </a>
            <p className="mt-4 text-cream/70">
              <span className="font-display italic">{brand.tagline}</span> — a cozy corner for
              coffee, conversations and everything in between.
            </p>
            <div className="mt-6 flex gap-3.5">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-cream/10 text-cream transition duration-300 hover:-translate-y-1 hover:bg-gold/20 hover:text-gold"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* links */}
          <div>
            <p className="overline-serif text-xs font-bold uppercase text-gold">Explore</p>
            <ul className="mt-5 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="group flex items-center gap-2 text-sm text-cream/80 transition hover:text-gold">
                    <span className="h-1 w-1 rounded-full bg-gold" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* location + hours */}
          <div>
            <p className="overline-serif text-xs font-bold uppercase text-gold">Visit</p>
            <div className="mt-5 flex items-start gap-3 text-sm text-cream/85">
              <MapPin className="h-5 w-5 shrink-0 text-gold" />
              <span>
                {contact.addressLine1}
                <br />
                {contact.city}
              </span>
            </div>
            <div className="mt-5 space-y-1.5 text-sm text-cream/70">
              {contact.openingHours.map((o) => (
                <p key={o.days}>
                  {o.days} · <span className="text-gold">{o.hours}</span>
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-6 sm:flex-row">
          <p className="text-xs text-cream/60">© {year} {brand.fullName}. All Rights Reserved.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 text-xs font-semibold text-cream/70 transition hover:text-gold"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}