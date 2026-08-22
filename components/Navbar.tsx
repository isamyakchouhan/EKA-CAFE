"use client";

import { useEffect, useState } from "react";
import { Menu, X, CoffeeIcon } from "./icons";
import { useBooking } from "./Booking";
import { brand, navLinks } from "@/data/cafe";

export default function Navbar() {
  const { openBooking } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  // glassy navbar once the page scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // scroll-spy for the active link
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // close the mobile menu on link click
  const handleNav = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-cream/85 shadow-[0_12px_40px_-20px_rgba(32,23,15,0.35)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 sm:px-8 ${
          scrolled || open ? "py-3" : "py-5"
        }`}
        aria-label="Main navigation"
      >
        {/* logo */}
        <a
          href="#home"
          onClick={handleNav}
          className="group flex items-center gap-2.5"
          aria-label="EKA Café — back to top"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-espresso text-cream shadow-lg shadow-espresso/30 transition group-hover:bg-charcoal group-hover:rotate-6">
            <CoffeeIcon className="h-5 w-5" />
          </span>
          <span
            className={`font-display text-2xl font-semibold tracking-[0.14em] transition ${
              scrolled || open ? "text-espresso" : "text-cream"
            }`}
          >
            {brand.name.toUpperCase()}
          </span>
        </a>

        {/* desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={handleNav}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition ${
                  scrolled || open ? "text-espresso/70" : "text-cream/85"
                } hover:text-gold ${
                  active === link.href.slice(1)
                    ? "text-gold after:absolute after:inset-x-4 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-gold"
                    : "after:absolute after:inset-x-4 after:-bottom-0.5 after:h-0.5 after:scale-x-0 after:rounded-full after:bg-gold after:transition-transform after:duration-300 hover:after:scale-x-100"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA + hamburger */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openBooking}
            className="hidden rounded-full bg-gold px-5 py-2.5 text-sm font-bold text-espresso shadow-lg shadow-gold/30 transition duration-300 hover:-translate-y-0.5 hover:bg-caramel sm:inline-block"
          >
            Book a Table
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className={`flex h-10 w-10 items-center justify-center rounded-full transition lg:hidden ${
              scrolled || open
                ? "bg-espresso text-cream"
                : "bg-cream/15 text-cream backdrop-blur-md"
            }`}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* mobile panel */}
      <div
        className={`overflow-hidden transition-all duration-500 lg:hidden ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <ul className="space-y-1 px-5 pb-6 pt-2">
          {navLinks.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={handleNav}
                style={{ transitionDelay: open ? `${i * 40}ms` : "0ms" }}
                className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold text-espresso/80 transition hover:bg-latte hover:text-espresso ${
                  active === link.href.slice(1) ? "bg-latte text-espresso" : ""
                }`}
              >
                {link.label}
                <span className="text-gold">→</span>
              </a>
            </li>
          ))}
          <li className="pt-3">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openBooking();
              }}
              className="w-full rounded-full bg-gold px-5 py-3.5 text-sm font-bold text-espresso shadow-lg shadow-gold/30 transition hover:bg-caramel"
            >
              Book a Table
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}