"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type HeroSlideshowProps = {
  images: string[];
  interval?: number; // milliseconds between slides
};

export default function HeroSlideshow({
  images,
  interval = 6000,
}: HeroSlideshowProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;

    // Respect people who have "reduce motion" turned on
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % images.length);
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, interval]);

  return (
    <div className="absolute inset-0 -z-10" aria-hidden="true">
      {images.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          priority={i === 0}
          sizes="100vw"
          className={`object-cover transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Navy overlay so the text stays readable */}
      <div className="absolute inset-0 bg-navy/75" />
    </div>
  );
}