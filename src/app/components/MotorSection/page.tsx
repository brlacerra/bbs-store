"use client";

import Image from "next/image";
import Link from "next/link";

export default function MotorsportSection() {
    return (
        <section
            className="relative w-full max-h-[60vh] aspect-[32/9] overflow-hidden bg-black"
            aria-label="Motorsport BBS"
        >
            <Image
                src="/BBS/motorsport.jpg"
                alt="BBS Motorsport background"
                fill
                className="object-cover"
                priority
            />

            <div className="absolute inset-0 bg-black/40" />

            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                <h2 className="hero-title text-2xl md:text-4xl lg:text-5xl font-semibold tracking-wide text-white">
                    TECNOLOGIA ATRAVÉS DAS PISTAS
                </h2>
                <p className="mt-4 max-w-2xl text-md md:text-lg text-gray-200">
                    A BBS tem suas raízes no automobilismo e as pistas de corrida do mundo todo ainda são seu lar hoje em dia.
                </p>

            </div>
        </section>
    );
}
