"use client";

import * as React from "react";

type Img = { id: number; url: string; alt?: string };

export default function GalleryCarousel({ images }: { images: Img[] }) {
  const [active, setActive] = React.useState(0);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!images.length) return;
      if (e.key === "ArrowRight") setActive((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft") setActive((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [images.length]);

  if (!images.length) return null;

  const current = images[active];

  return (
    <div className="space-y-4">
      <div className="relative">
        <img
          key={current.id}
          src={current.url}
          alt={current.alt || ""}
          className="w-full max-h-[70vh] object-cover border border-neutral-200"
        />
        
      </div>

      <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 gap-2">
        {images.map((img, idx) => (
          <button
            key={img.id}
            onClick={() => setActive(idx)}
            className={`overflow-hidden border transition
              ${idx === active ? "border-black ring-1 ring-black" : "border-neutral-300 hover:border-neutral-400"}`}
            aria-label={`Selecionar imagem ${idx + 1}`}
          >
            <img
              src={img.url}
              alt={img.alt || ""}
              className="aspect-square object-cover"
            />
          </button>
        ))}
      </div>

      {images.length > 1 && (
        <div className="flex items-center justify-center gap-1 mt-1">
          {images.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 w-1.5 ${i === active ? "bg-black" : "bg-neutral-300"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
