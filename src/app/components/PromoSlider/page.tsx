"use client";

import * as React from "react";
import Image from "next/image";


type Slide = {
  src: string;          
  title: string;      
  theme?: "light" | "dark"; 
};

const slides: Slide[] = [
  { src: "/BBS/hero2/motorsport.jpg", title: "MOTORSPORT", theme: "light" },
  { src: "/BBS/hero2/performance.jpg", title: "PERFORMANCE", theme: "light" },
  { src: "/BBS/hero2/classic.jpg", title: "CLASSIC", theme: "light" },
  { src: "/BBS/hero2/utility.jpg", title: "UTILITY", theme: "light" },

];

export default function PromoSlider() {
  const [current, setCurrent] = React.useState(0);
  const [dragPx, setDragPx] = React.useState(0);
  const [lastMoveAt, setLastMoveAt] = React.useState<number | null>(null);
  const [vpWidth, setVpWidth] = React.useState(0);

  const viewportRef = React.useRef<HTMLDivElement | null>(null);
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const isDraggingRef = React.useRef(false);
  const startXRef = React.useRef(0);

  const goTo = (idx: number) => {
    const len = slides.length;
    setCurrent(((idx % len) + len) % len);
  };
  const next = () => goTo(current + 1);
  const prev = () => goTo(current - 1);


  React.useEffect(() => {
    if (!viewportRef.current) return;
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) {
        const w = Math.round(e.contentRect.width);
        if (w > 0) setVpWidth(w);
      }
    });
    ro.observe(viewportRef.current);
    return () => ro.disconnect();
  }, []);

  React.useEffect(() => {
    const node = trackRef.current;
    if (!node) return;
    const prevent = (ev: Event) => ev.preventDefault();
    node.addEventListener("dragstart", prevent);
    return () => node.removeEventListener("dragstart", prevent);
  }, []);

  const endDrag = React.useCallback((pointerId?: number, target?: Element | null) => {
    if (target && pointerId !== undefined) {
      (target as Element).releasePointerCapture?.(pointerId);
    }
    if (!isDraggingRef.current) {
      setDragPx(0);
      return;
    }
    const width = vpWidth || 1;
    const threshold = Math.max(35, width * 0.06);
    let fastSwipe = false;
    if (lastMoveAt != null) {
      const dt = Math.max(1, performance.now() - lastMoveAt); 
      const speed = Math.abs(dragPx) / dt;
      fastSwipe = speed > 0.35;
    }
    if (Math.abs(dragPx) > threshold || fastSwipe) {
      dragPx < 0 ? next() : prev();
    }
    isDraggingRef.current = false;
    setDragPx(0);
  }, [dragPx, lastMoveAt, vpWidth, current]);

  const onPointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    setLastMoveAt(performance.now());
    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    viewportRef.current?.classList.add("cursor-grabbing");
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    setDragPx(e.clientX - startXRef.current);
    setLastMoveAt(performance.now());
  };
  const onPointerUp = (e: React.PointerEvent) => {
    viewportRef.current?.classList.remove("cursor-grabbing");
    endDrag(e.pointerId, e.currentTarget as Element);
  };
  const onPointerCancel = (e: React.PointerEvent) => {
    viewportRef.current?.classList.remove("cursor-grabbing");
    endDrag(e.pointerId, e.currentTarget as Element);
  };
  const onPointerLeave = (e: React.PointerEvent) => {
    if (isDraggingRef.current) onPointerUp(e);
  };

  const trackWidthPx = vpWidth * slides.length;
  const translatePx = -(current * vpWidth) + dragPx;

  return (
    <section
      className="w-full py-10"
      aria-roledescription="carrossel"
      aria-label="Promoções BBS-Store"
    >
      <div
        ref={viewportRef}
        className="relative w-full max-h-[60vh] aspect-[32/9] overflow-hidden touch-pan-y cursor-grab select-none bg-black/80"
      >
        <div
          ref={trackRef}
          className="absolute inset-0 flex will-change-transform"
          style={{
            width: `${trackWidthPx}px}`,
            transform: `translate3d(${translatePx}px, 0, 0)`,
            transition: isDraggingRef.current ? "none" : "transform 450ms ease-out",
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
          onPointerLeave={onPointerLeave}
        >
          {slides.map((s, i) => {
            const light = (s.theme ?? "light") === "light";
            const titleClass = light ? "text-white" : "text-neutral-900";

            return (
              <div key={i} className="relative h-full shrink-0" style={{ width: `${vpWidth}px` }}>
                <Image
                  src={s.src}
                  alt={s.title}
                  fill
                  className="object-cover"
                  sizes="100vw"
                  priority={i === 0}
                />

                <div
                  className={`absolute inset-0 pointer-events-none ${
                    light ? "bg-black/20" : "bg-white/10"
                  }`}
                />

                <div className="absolute inset-0 flex items-center justify-center px-6">
                  <h3
                    className={`hero-title text-2xl md:text-4xl lg:text-5xl font-semibold tracking-wide drop-shadow ${titleClass} text-center`}
                  >
                    {s.title}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
