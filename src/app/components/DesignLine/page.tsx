"use client";

import Image from "next/image";
import Link from "next/link";

type Line = {
  slug: string;
  title: string;      
  subtitle?: string; 
  img: string;      
};

const lines: Line[] = [
  { slug: "performance", title: "PERFORMANCE", img: "/BBS/designlines/performance.png" },
  { slug: "motorsport",  title: "MOTORSPORT", img: "/BBS/designlines/motorsport.png" },
  { slug: "utility",     title: "UTILITY",    img: "/BBS/designlines/utility.png" },
  { slug: "classic",     title: "CLASSIC",    img: "/BBS/designlines/classic.png" },
];

export default function DesignLines() {
  return (
    <section className="w-full py-16">
      <div className="container mx-auto px-6">
        <h2 className="hero-title text-center text-3xl md:text-5xl tracking-wide text-neutral-700">
          LINHAS DE DESIGN
        </h2>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {lines.map((item) => (
            <Link
              key={item.slug}
              href={`/products#${item.slug}`}
              className="group block rounded-md bg-neutral-100 py-8 px-4 transition hover:bg-neutral-200/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
            >
              <div>
                <div className="text-lg font-semibold tracking-wide text-neutral-700">
                  {item.title}
                </div>
                <div className="mt-1 text-sm tracking-widest text-neutral-500">
                  {item.subtitle ?? "DESIGN"}
                </div>
              </div>

              <div className="mt-8 flex items-center justify-center">
                <div className="relative h-44 w-44 md:h-52 md:w-52">
                  <Image
                    src={item.img}
                    alt={`${item.title} wheel`}
                    fill
                    className="object-contain drop-shadow-[0_12px_16px_rgba(0,0,0,0.25)] transition duration-300 group-hover:scale-105"
                    sizes="(min-width: 1024px) 13rem, (min-width: 768px) 11rem, 10rem"
                    priority={false}
                  />
                </div>
              </div>

              <div className="mt-10 text-center text-neutral-600">
                <span className="inline-flex items-center gap-2 text-sm">
                  Leia mais
                  <span className="translate-y-[1px] transition group-hover:translate-x-0.5">
                    ›
                  </span>
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link
            href="/products"
            className="rounded-full border-2 border-neutral-400 px-8 py-3 text-sm tracking-wide text-neutral-700 transition hover:bg-neutral-800 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
          >
            TODOS OS MODELOS
          </Link>
        </div>
      </div>
    </section>
  );
}
