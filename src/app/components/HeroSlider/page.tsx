"use client";

import * as React from "react";
import Image from "next/image";
import { Video } from "lucide-react";
import Link from "next/link";

type Slide = {
    src: string;
    type: "image" | "video";
    title: string;
    text: string;
    button: string;
    href: string;
    theme: "light" | "dark";
};

const slides: Slide[] = [
    { src: "/BBS/heros/hero0.webm", type: "video", title: "EXPERIÊNCIA DE LIBERDADE ILIMITADA", text: "Inovação, Tecnologia e Design", button: "Veja mais", href: "/products", theme: "light" },
    { src: "/BBS/heros/hero1.jpg", type: "image", title: "MAIS FORTES DO QUE NUNCA!", text: "Agora com 100% de compatibilidade", button: "Veja no seu carro", href: "/products", theme: "light" },
    { src: "/BBS/heros/hero2.jpg", type: "image", title: "NOVA LINHA", text: "FL", button: "Criar build", href: "/builder", theme: "dark" },
    { src: "/BBS/heros/hero3.jpg", type: "image", title: "ALUMÍNIO FORJADO EM 2 PARTES", text: "RT-X", button: "Saiba mais", href: "/about", theme: "dark" },
    { src: "/BBS/heros/hero4.jpg", type: "image", title: "ALUMÍNIO FORJADO EM 1 PARTE", text: "FI-R Evo", button: "Explorar galeria", href: "/gallery", theme: "light" },
    { src: "/BBS/heros/hero5.jpg", type: "image", title: "A MODERNIDADE E A SEGURANÇA QUE TOCAM O ASFALTO", text: "RE-V7", button: "Entrar agora", href: "/login", theme: "dark" },
];


export default function HeroSlider() {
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
        const ro = new ResizeObserver(entries => {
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
        const prevent = (e: Event) => e.preventDefault();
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
            className="relative w-full flex items-center justify-center bg-black/90 select-none"
            aria-roledescription="carrossel"
            aria-label="Destaques BBS-Store"
        >
            <div
                ref={viewportRef}
                className="relative w-full max-h-[80vh] aspect-[16/9] overflow-hidden touch-pan-y cursor-grab select-none"
            >
                <div
                    ref={trackRef}
                    className="absolute inset-0 flex"
                    style={{
                        width: `${trackWidthPx}px`,
                        transform: `translate3d(${translatePx}px, 0, 0)`,
                        transition: isDraggingRef.current ? "none" : "transform 500ms ease-out",
                    }}
                    onPointerDown={onPointerDown}
                    onPointerMove={onPointerMove}
                    onPointerUp={onPointerUp}
                    onPointerCancel={onPointerCancel}
                    onPointerLeave={onPointerLeave}
                >
                    {slides.map((s, i) => {
                        const light = s.theme === "light";
                        const titleClass = light ? "text-white" : "text-neutral-900";
                        const textClass = light ? "text-gray-200" : "text-neutral-700";
                        const btnClass = light
                            ? "bg-white text-neutral-900 hover:bg-white/90"
                            : "bg-neutral-900 text-white hover:bg-neutral-800";

                        return (
                            <div
                                key={i}
                                className="relative h-full shrink-0"
                                style={{ width: `${vpWidth}px` }}
                            >
                                {s.type === "image" ? (
                                    <Image
                                    src={s.src}
                                    alt={s.title}
                                    fill
                                    className="object-cover"
                                    sizes="100vw"
                                    priority={i === 0}
                                />
                                ) : (
                                    <video
                                        src={s.src}
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        className="object-cover w-full h-full"
                                    />
                                )}
                                <div
                                    className={`absolute inset-0 flex will-change-transform pointer-events-none ${light ? "bg-black/20" : "bg-transparent"
                                        }`}
                                />
                                <div className="absolute inset-y-0 left-0 flex items-center">
                                    <div className="px-6 md:px-16 max-w-6xl">
                                        <h2 className={`hero-title text-xl lg:text-6xl md:text-4xl  font-bold drop-shadow ${titleClass}`}>
                                            {s.title}
                                        </h2>
                                        <p className={`mt-4 text-md lg:text-4xl md:text-xl ${textClass}`}>{s.text}</p>
                                        <Link
                                            href={s.href}
                                            className={`mt-6 inline-block px-8 py-3 rounded-xl border-2 text-sm md:text-lg font-medium transition flex will-change-transform
                                                ${light
                                                    ? "border-white text-white hover:bg-white hover:text-neutral-900"
                                                    : "border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white"
                                                }`}
                                        >
                                            {s.button}
                                        </Link>

                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
                    {slides.map((s, i) => {
                        const active = i === current;
                        return (
                            <button
                                key={i}
                                type="button"
                                aria-label={`Ir para o slide ${i + 1}: ${s.title}`}
                                aria-pressed={active}
                                title={`Slide ${i + 1}`}
                                onClick={() => setCurrent(i)}
                                className={`h-1.5 w-7 rounded-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 ${active ? "bg-white" : "bg-white/50 hover:bg-white/70"
                                    }`}
                            />
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
