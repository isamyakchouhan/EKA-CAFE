"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, InstagramIcon, Send, Check } from "@/components/icons";
import Reveal from "./Reveal";
import { contact } from "@/data/cafe";

const field =
  "w-full rounded-2xl border border-espresso/10 bg-white/70 px-4 py-3 text-sm text-espresso placeholder:text-espresso/40 outline-none transition focus:border-gold/70 focus:bg-white focus:ring-2 focus:ring-gold/20";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  const isPhoneReal = !/\+91\s*X/i.test(contact.phone);
  const telHref = `tel:${contact.phone.replace(/[^+\d]/g, "")}`;

  const details = [
    { icon: <MapPin className="h-5 w-5" />, title: "Address", lines: [contact.addressLine1, contact.city], href: undefined, external: false },
    { icon: <Phone className="h-5 w-5" />, title: "Call Us", lines: [contact.phone], href: isPhoneReal ? telHref : undefined, external: false },
    { icon: <Mail className="h-5 w-5" />, title: "Email", lines: [contact.email], href: `mailto:${contact.email}`, external: false },
    { icon: <InstagramIcon className="h-5 w-5" />, title: "Instagram", lines: [`@${contact.instagramHandle}`], href: contact.instagramUrl, external: true },
  ];

  return (
    <section id="contact" className="relative overflow-hidden bg-latte/60 py-20 sm:py-28 scroll-mt-20">
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-sand/50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="overline-serif text-xs font-bold uppercase text-gold">Say Hello</p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-espresso sm:text-5xl">Contact EKA</h2>
          <p className="mt-4 text-mocha">
            Questions, feedback or plan an event — drop us a line and we&apos;ll get back to you.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* details */}
          <Reveal>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {details.map((d) => {
                const inner = (
                  <>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-coffee to-mocha text-cream">
                      {d.icon}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-espresso">{d.title}</p>
                      {d.lines.map((l) => (
                        <p key={l} className="mt-0.5 text-sm text-mocha">
                          {l}
                        </p>
                      ))}
                    </div>
                  </>
                );
                const cardClasses =
                  "group flex items-start gap-3 rounded-3xl border border-espresso/5 bg-white/70 p-5 shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:bg-white hover:shadow-[var(--shadow-float)]";
                return d.href ? (
                  <a
                    key={d.title}
                    href={d.href}
                    target={d.external ? "_blank" : undefined}
                    rel={d.external ? "noreferrer" : undefined}
                    className={cardClasses}
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={d.title} className={cardClasses}>
                    {inner}
                  </div>
                );
              })}
              {/* hours card spanning */}
              <div className="rounded-3xl border border-espresso/5 bg-charcoal p-5 text-cream shadow-[var(--shadow-soft)] sm:col-span-2">
                <div className="flex items-start gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold/20 text-gold">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold">Opening Hours</p>
                    {contact.openingHours.map((o) => (
                      <p key={o.days} className="mt-0.5 text-sm text-cream/75">
                        <span className="text-cream/60">{o.days}:</span> {o.hours}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
{/* form */}
          <Reveal delay={120}>
            <div className="rounded-[2rem] border border-espresso/5 bg-white/80 p-7 shadow-[var(--shadow-float)] sm:p-9">
              {sent ? (
                <div className="anim-stamp flex flex-col items-center gap-3 py-16 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-gold">
                    <Check className="h-8 w-8" />
                  </span>
                  <h3 className="font-display text-2xl text-espresso">Message Sent!</h3>
                  <p className="max-w-xs text-sm text-mocha">
                    Thanks for reaching out — we&apos;ll reply as soon as we can.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-2 rounded-full border border-espresso/20 px-5 py-2.5 text-sm font-semibold text-espresso transition hover:bg-latte"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-mocha">
                      Name
                    </label>
                    <input id="c-name" required type="text" placeholder="Your name" className={field} />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-mocha">
                      Email
                    </label>
                    <input id="c-email" required type="email" placeholder="you@email.com" className={field} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="c-phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-mocha">
                      Phone
                    </label>
                    <input id="c-phone" type="tel" placeholder="+91 …" className={field} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="c-msg" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-mocha">
                      Message
                    </label>
                    <textarea id="c-msg" required rows={5} placeholder="How can we help?" className={field} />
                  </div>
                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="group flex w-full items-center justify-center gap-2 rounded-full bg-gold px-7 py-4 text-sm font-bold text-espresso shadow-lg shadow-gold/25 transition duration-300 hover:-translate-y-0.5 hover:bg-caramel"
                    >
                      Send Message
                      <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </button>
                    <p className="mt-3 text-center text-xs text-espresso/50">
                      We usually reply within a day — form preview, connect a service like Formspree to
                      receive messages.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}