"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type Photo = { src: string; alt: string };

// How the small photos on the right fill the 2 x 2 grid, depending on how many there are
function cellClass(index: number, count: number) {
  if (count === 1) return "col-span-2 row-span-2";
  if (count === 2) return "col-span-2";
  if (count === 3 && index === 0) return "col-span-2";
  return "";
}

export default function PropertyGallery({ photos }: { photos: Photo[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const prev = useCallback(
    () =>
      setOpenIndex((i) =>
        i === null ? i : (i - 1 + photos.length) % photos.length
      ),
    [photos.length]
  );
  const next = useCallback(
    () => setOpenIndex((i) => (i === null ? i : (i + 1) % photos.length)),
    [photos.length]
  );

  // Keyboard controls and no page scrolling while the viewer is open
  useEffect(() => {
    if (openIndex === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIndex, close, prev, next]);

  // Keep the current thumbnail in view inside the viewer
  useEffect(() => {
    if (openIndex === null) return;
    document
      .getElementById(`viewer-thumb-${openIndex}`)
      ?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [openIndex]);

  if (photos.length === 0) {
    return (
      <div className="flex aspect-[16/9] items-center justify-center rounded border border-dashed border-navy/30 bg-navy/5 text-navy/60">
        Photos coming soon
      </div>
    );
  }

  const side = photos.slice(1, 5);

  return (
    <>
      <div
        className={`relative grid gap-2 overflow-hidden rounded md:h-[420px] ${
          side.length > 0 ? "md:grid-cols-2" : ""
        }`}
      >
        {/* Big photo */}
        <button
          type="button"
          onClick={() => setOpenIndex(0)}
          aria-label="Open photo viewer"
          className="relative aspect-[4/3] md:aspect-auto md:h-full"
        >
          <Image
            src={photos[0].src}
            alt={photos[0].alt}
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </button>

        {/* Small photos (hidden on phones) */}
        {side.length > 0 && (
          <div className="hidden h-full grid-cols-2 grid-rows-2 gap-2 md:grid">
            {side.map((photo, i) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setOpenIndex(i + 1)}
                aria-label={`Open photo ${i + 2}`}
                className={`relative ${cellClass(i, side.length)}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}

        {photos.length > 1 && (
          <button
            type="button"
            onClick={() => setOpenIndex(0)}
            className="absolute bottom-3 right-3 rounded bg-white px-4 py-2 text-sm font-semibold text-navy shadow hover:bg-white/90"
          >
            See all {photos.length} photos
          </button>
        )}
      </div>

      {/* Thumbnail strip with every photo */}
      {photos.length > 1 && (
        <div className="mt-2 flex gap-2 overflow-x-auto pb-2 md:hidden">
          {photos.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setOpenIndex(i)}
              aria-label={`Open photo ${i + 1} of ${photos.length}`}
              className="relative aspect-[4/3] w-24 shrink-0 overflow-hidden rounded sm:w-28"
            >
              <Image
                src={photo.src}
                alt=""
                fill
                sizes="112px"
                className="object-cover hover:opacity-80"
              />
            </button>
          ))}
        </div>
      )}

      {/* Full-screen viewer */}
      {openIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-50 flex flex-col bg-black/95"
        >
          <div className="flex items-center justify-between px-4 py-3 text-white">
            <p className="text-sm">
              {openIndex + 1} / {photos.length}
            </p>
            <button
              type="button"
              onClick={close}
              aria-label="Close photo viewer"
              className="rounded p-2 hover:bg-white/10"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <div className="relative min-h-0 flex-1">
            <Image
              key={photos[openIndex].src}
              src={photos[openIndex].src}
              alt={photos[openIndex].alt}
              fill
              sizes="100vw"
              className="object-contain"
            />

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous photo"
                  className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-navy hover:bg-white"
                >
                  <ChevronLeft className="h-6 w-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next photo"
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-navy hover:bg-white"
                >
                  <ChevronRight className="h-6 w-6" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {/* Viewer thumbnails */}
          {photos.length > 1 && (
            <div className="flex gap-2 overflow-x-auto px-4 py-3">
              {photos.map((photo, i) => (
                <button
                  key={photo.src}
                  id={`viewer-thumb-${i}`}
                  type="button"
                  onClick={() => setOpenIndex(i)}
                  aria-label={`Show photo ${i + 1} of ${photos.length}`}
                  aria-current={i === openIndex}
                  className={`relative aspect-[4/3] w-20 shrink-0 overflow-hidden rounded border-2 ${
                    i === openIndex
                      ? "border-white"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}