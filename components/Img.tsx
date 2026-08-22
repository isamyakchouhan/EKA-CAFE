"use client";

import { useState } from "react";

type ImgProps = {
  src: string;
  alt: string;
  /** Extra classes applied to the outer rounded wrapper. */
  className?: string;
  /** Extra classes applied to the <img> itself (e.g. hover zoom). */
  imgClassName?: string;
  /** Preload this image (hero). */
  eager?: boolean;
  /** Shown in the fallback tile if the image fails to load. */
  fallback?: string;
};

/**
 * A reliable image that renders a branded fallback tile (latte gradient +
 * icon) instead of a broken image if a photo path ever 404s.
 */
export default function Img({
  src,
  alt,
  className = "",
  imgClassName = "",
  eager = false,
  fallback = "EKA",
}: ImgProps) {
  const [broken, setBroken] = useState(false);

  if (broken) {
    return (
      <div
        className={`relative overflow-hidden ${className || "aspect-[4/3]"} bg-latte flex items-center justify-center`}
        aria-label={alt}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-latte via-sand to-coffee opacity-80" />
        <span className="relative text-espresso font-display text-4xl tracking-tighte select-none">
          {fallback.slice(0, 3)}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      aria-label={alt}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        onError={() => setBroken(true)}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}