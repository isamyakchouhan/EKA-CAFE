import type { ComponentType } from "react";
import {
  ArrowRight,
  ArrowDown,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  Laptop,
  Map as MapIcon,
  MapPin,
  Mail,
  Phone,
  Quote,
  Sparkles,
  Send,
  Star,
  Users,
  Camera,
  CalendarDays,
  User,
  X,
  Menu,
  Coffee as LucideCoffee,
} from "lucide-react";

export {
  ArrowRight,
  ArrowDown,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  Laptop,
  MapIcon,
  MapPin,
  Mail,
  Phone,
  Quote,
  Sparkles,
  Send,
  Star,
  Users,
  Camera,
  CalendarDays,
  User,
  X,
  Menu,
  LucideCoffee,
};

/* ── bespoke inline brand icons ─────────────────────── */

export function CoffeeIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 7h11v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V7Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M15 9h2.5a2.5 2.5 0 0 1 0 5H15" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M5 20h9M8.5 4.5V3M11.5 3.5v-1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function PizzaIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M3.5 10.5 13.5 3.5C18 6 21 10 21.5 15.5l-11 4.5C10 15 8 11.5 3.5 10.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="11.3" cy="8.2" r="1.2" fill="currentColor" />
      <circle cx="8.4" cy="12" r="1.2" fill="currentColor" />
      <circle cx="13.5" cy="12.6" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

export function FacebookIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 8.5V7a1.5 1.5 0 0 1 1.5-1.5H17V2.5h-3A4 4 0 0 0 10 6.5v2H7.5v3H10v9.5h3.5V11.5H17l.5-3h-3.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GoogleMapsIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 21s-6.5-5.4-6.5-10A6.5 6.5 0 0 1 12 4.5 6.5 6.5 0 0 1 18.5 11c0 4.6-6.5 10-6.5 10Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11" r="2.6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function GlassIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 4h8l-.8 6.2a3.2 3.2 0 0 1-6.4 0L8 4Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M12 14v5.5M9 20.5h6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

/* ── data-driven icon map ──────────────────────────── */

export type IconName =
  | "coffee"
  | "pizza"
  | "spark"
  | "sparkles"
  | "heart"
  | "users"
  | "camera"
  | "laptop"
  | "map";

const dataIconMap: Record<IconName, ComponentType<{ className?: string }>> = {
  coffee: CoffeeIcon,
  pizza: PizzaIcon,
  spark: Sparkles,
  sparkles: Sparkles,
  heart: Heart,
  users: Users,
  camera: Camera,
  laptop: Laptop,
  map: MapIcon,
};

export function DataIcon({ name, className = "" }: { name: string; className?: string }) {
  const Icon = dataIconMap[name as IconName] ?? Sparkles;
  return <Icon className={className} />;
}