"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { Check, CalendarDays, Clock, User, Users, MessageSquare, Phone, X, Loader2 } from "lucide-react";

type BookingContextValue = {
  openBooking: () => void;
  closeBooking: () => void;
  isOpen: boolean;
};

const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within <BookingProvider>");
  return ctx;
}

const inputStyles =
  "w-full rounded-2xl border border-espresso/10 bg-cream/70 px-4 py-3 text-sm text-espresso placeholder:text-espresso/40 outline-none transition focus:border-gold/70 focus:bg-cream focus:ring-2 focus:ring-gold/20";

const labelStyles =
  "mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-mocha";

export default function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openBooking = useCallback(() => setIsOpen(true), []);
  const closeBooking = useCallback(() => setIsOpen(false), []);

  // lock page scroll + close on Escape while open
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  return (
    <BookingContext.Provider value={{ openBooking, closeBooking, isOpen }}>
      {children}
      {isOpen && <BookingModal onClose={closeBooking} />}
    </BookingContext.Provider>
  );
}
function BookingModal({ onClose }: { onClose: () => void }) {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulated async request — swap with a real booking endpoint if available.
    window.setTimeout(() => {
      setSubmitting(false);
      setSent(true);
    }, 700);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-charcoal/60 p-0 backdrop-blur-sm anim-fade-down sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Book a table at EKA"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="anim-stamp relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-[2rem] bg-cream shadow-[var(--shadow-float)] sm:rounded-[2rem]">
        {/* header */}
        <div className="relative overflow-hidden rounded-t-[2rem] bg-charcoal px-6 pb-6 pt-7 text-cream sm:rounded-t-[2rem]">
          <div
            className="absolute -right-16 -top-16 h-48 w-48 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(199,154,78,0.5), transparent 65%)" }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking form"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-cream/70 transition hover:bg-cream/10 hover:text-cream"
          >
            <X className="h-5 w-5" />
          </button>
          <p className="overline-serif text-[0.7rem] font-semibold uppercase text-gold">Reserve your table</p>
          <h3 className="mt-1 font-display text-3xl">Book a Table at EKA</h3>
          <p className="mt-2 text-sm text-cream/70">Tell us when — we&apos;ll save you a cozy corner.</p>
        </div>

        {/* body */}
        <div className="px-6 py-6">
          {sent ? (
            <div className="anim-stamp flex flex-col items-center gap-3 py-10 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/15 text-gold">
                <Check className="h-8 w-8" />
              </div>
              <h4 className="font-display text-2xl text-espresso">Request Received!</h4>
              <p className="max-w-xs text-sm text-mocha">
                Thanks — we&apos;ll save you a cozy corner. Our team will confirm your table shortly;
                this is not an automatic confirmation.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-3 rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-cream transition hover:bg-charcoal"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="bk-name" className={labelStyles}>
                  <User className="h-3.5 w-3.5" /> Name
                </label>
                <input id="bk-name" required autoFocus type="text" placeholder="Your name" className={inputStyles} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="bk-phone" className={labelStyles}>
                  <Phone className="h-3.5 w-3.5" /> Phone Number
                </label>
                <input id="bk-phone" required type="tel" placeholder="+91 …" className={inputStyles} />
              </div>
              <div>
                <label htmlFor="bk-date" className={labelStyles}>
                  <CalendarDays className="h-3.5 w-3.5" /> Date
                </label>
                <input id="bk-date" required type="date" min={today} className={inputStyles} />
              </div>
              <div>
                <label htmlFor="bk-time" className={labelStyles}>
                  <Clock className="h-3.5 w-3.5" /> Time
                </label>
                <input id="bk-time" required type="time" step={1800} className={inputStyles} />
              </div>
            <div className="sm:col-span-2">
                <label htmlFor="bk-guests" className={labelStyles}>
                  <Users className="h-3.5 w-3.5" /> Number of Guests
                </label>
                <select id="bk-guests" className={inputStyles} defaultValue="2">
                  {["1", "2", "3", "4", "5", "6+"].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === "1" ? "guest" : "guests"}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="bk-note" className={labelStyles}>
                  <MessageSquare className="h-3.5 w-3.5" /> Special Request{" "}
                  <span className="font-normal normal-case tracking-normal text-espresso/40">(optional)</span>
                </label>
                <textarea
                  id="bk-note"
                  rows={3}
                  placeholder="Window seat, surprise dessert, birthday …"
                  className={inputStyles}
                />
              </div>
              <div className="pt-1 sm:col-span-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-bold text-espresso shadow-lg shadow-gold/25 transition hover:-translate-y-0.5 hover:bg-caramel disabled:translate-y-0 disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending…
                    </>
                  ) : (
                    "Request Reservation"
                  )}
                </button>
                <p className="mt-3 text-center text-[0.7rem] text-espresso/50">
                  Submitting a request — availability is confirmed by our team.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}