"use client";

import Image from "next/image";

type Tech = {
  key: "forging" | "flow" | "casting";
  title: string;          // FORGING | FLOW FORMING | CASTING
  weight: string;         // ex: "7,8kg"
  priceFrom: string;      // ex: "925,82 €"
  img: string;            // /BBS/manu/forging.png (fundo transparente ideal)
  barClass: string;       // cor da barra superior
};

const technologies: Tech[] = [
  {
    key: "forging",
    title: "FORJAMENTO",
    weight: "7,8kg",
    priceFrom: "R$ 5878,23",
    img: "/BBS/manu/forging.png",
    barClass: "bg-[#FFC400]",
  },
  {
    key: "flow",
    title: "FLOW FORMING",
    weight: "10,5kg",
    priceFrom: "R$ 3490,67",
    img: "/BBS/manu/flowforming.png",
    barClass: "bg-neutral-400",
  },
  {
    key: "casting",
    title: "FUNDIÇÃO",
    weight: "14,7kg",
    priceFrom: "R$ 1616,89",
    img: "/BBS/manu/casting.png",
    barClass: "bg-black", 
  },
];

export default function Manufacturing() {
  return (
    <section className="w-full py-16">
      <div className="container mx-auto px-6">
        <h2 className="hero-title text-center text-3xl md:text-5xl tracking-wide text-neutral-700">
          TECNOLOGIA DE FABRICAÇÃO
        </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {technologies.map((t) => (
            <div
              key={t.key}
              className="rounded-md bg-neutral-100/90 shadow-sm ring-1 ring-neutral-200/60 overflow-hidden"
            >
              <div className={`${t.barClass} h-10 w-full flex items-center justify-center`}>
                <span className="text-white tracking-wide uppercase">{t.title}</span> 
                </div>

              <div className="px-10 pt-8 text-center">
                <p className="text-neutral-500">
                  Peso de{" "}
                  <span className="font-semibold text-neutral-700">{t.weight}</span>
                  <sup className="ml-0.5 align-top text-[10px] text-neutral-400">[a]</sup>
                </p>
              </div>

              <div className="mt-6 flex items-center justify-center px-10">
                <div className="relative h-52 w-full max-w-[340px]">
                  <Image
                    src={t.img}
                    alt={`${t.title} cross section`}
                    fill
                    className="object-contain"
                    sizes="(min-width: 1024px) 340px, 80vw"
                    priority={false}
                  />
                </div>
              </div>

              <div className="mx-12 mt-8 h-px bg-neutral-300/60" />

              <div className="px-10 py-6 text-center">
                <p className="text-neutral-500">
                  Por{" "}
                  <span className="font-semibold text-neutral-700">{t.priceFrom}</span>
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center text-xs text-neutral-500">
          [a] Peso por roda (8Jx18H2) conforme DIN 12487-1, variações podem ocorrer conforme medidas.
        </div>
      </div>
    </section>
  );
}
