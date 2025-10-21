import { PrismaClient } from "@prisma/client";
import Link from "next/link";
import WheelCard from "@/app/components/wheels/WheelCard";
import Navbar from "@/app/components/Navbar/Navbar.server";
import Footer from "@/app/components/Footer/page";

const prisma = new PrismaClient();

type CatKey = "PERFORMANCE" | "MOTORSPORT" | "UTILITY" | "CLASSIC";
const CAT_META: Record<CatKey, { title: string; anchor: string; banner: string; blurb: string }> = {
  PERFORMANCE: {
    title: "PERFORMANCE DESIGN",
    anchor: "performance",
    banner: "/BBS/banners/performance.jpg",
    blurb: "Mínimo de massa, máximo de estabilidade — para quem cobra desempenho.",
  },
  MOTORSPORT: {
    title: "MOTORSPORT",
    anchor: "motorsport",
    banner: "/BBS/banners/motorsport.jpg",
    blurb: "DNA de pista aplicado à rua.",
  },
  UTILITY: {
    title: "UTILITY",
    anchor: "utility",
    banner: "/BBS/banners/utility.jpg",
    blurb: "Robustez e versatilidade no dia a dia.",
  },
  CLASSIC: {
    title: "CLASSIC",
    anchor: "classic",
    banner: "/BBS/banners/classic1.jpg",
    blurb: "Ícones atemporais com presença marcante.",
  },
};

function uniq<T>(arr: T[]) { return Array.from(new Set(arr)); }
function sizesLabel(diams: number[]) {
  if (!diams.length) return "—";
  const min = Math.min(...diams), max = Math.max(...diams);
  return min === max ? `${min}"` : `${min}" – ${max}"`;
}

export default async function ProductsByCategoryPage() {
  const [performance, motorsport, utility, classic] = await Promise.all([
    prisma.wheel.findMany({
      where: { category: "PERFORMANCE" },
      include: { finishes: true, sizes: true, images: true },
      orderBy: [{ createdAt: "desc" }],
      take: 3,
    }),
    prisma.wheel.findMany({
      where: { category: "MOTORSPORT" },
      include: { finishes: true, sizes: true, images: true },
      orderBy: [{ createdAt: "desc" }],
      take: 3,
    }),
    prisma.wheel.findMany({
      where: { category: "UTILITY" },
      include: { finishes: true, sizes: true, images: true },
      orderBy: [{ createdAt: "desc" }],
      take: 3,
    }),
    prisma.wheel.findMany({
      where: { category: "CLASSIC" },
      include: { finishes: true, sizes: true, images: true },
      orderBy: [{ createdAt: "desc" }],
      take: 3,
    }),
  ]);

  const sections: Array<{ key: CatKey; wheels: typeof performance }> = [
    { key: "PERFORMANCE", wheels: performance },
    { key: "MOTORSPORT",  wheels: motorsport },
    { key: "UTILITY",     wheels: utility },
    { key: "CLASSIC",     wheels: classic },
  ];

  return (
    <>
    <Navbar />
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      <div className="sticky top-25 z-30 bg-white/80 backdrop-blur p-2 flex flex-wrap gap-2 justify-center">
        {sections.map(({ key }) => (
          <a key={key} href={`#${CAT_META[key].anchor}`} className="px-3 py-2 text-sm border hover:bg-neutral-50">
            {CAT_META[key].title}
          </a>
        ))}
      </div>

      <div className="p-2 flex flex-wrap gap-2 justify-center flex-col items-center text-center text-neutral-800">
        <h2 className="text-5xl text-grey-200">OVERVIEW DE PRODUTOS</h2>
        <p className="pt-5 text-lg">Inovando tecnologicamente com qualidade excepcional e designs de ponta.</p>
      </div>

      

      {sections.map(({ key, wheels }) => {
        const meta = CAT_META[key];

        return (
          <section key={key} id={meta.anchor} className="scroll-mt-24 space-y-6">
            <div className="relative overflow-hidden border">
              <img src={meta.banner} alt={meta.title} className="w-full h-[420px] object-cover" />
              <div className="absolute inset-0 bg-black/35" />
              <div className="absolute inset-0 p-6 md:p-10 text-white flex flex-col justify-end">
                <div className="text-2xl md:text-4xl tracking-widest font-bold">{meta.title}</div>
                <h2 className="text-2xl md:text-3xl">{meta.blurb}</h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {wheels.map((w) => {
                const byFinish: Record<string, string> = {};
                for (const f of w.finishes) {
                  const imgs = w.images.filter(i => i.finishId === f.id).sort((a,b) => a.sort - b.sort);
                  const img = imgs.find(i => i.isPrimary) ?? imgs.find(i => i.angle === "FRONT") ?? imgs[0];
                  if (img?.url) byFinish[String(f.id)] = img.url;
                }
                const general = w.images.filter(i => !i.finishId).sort((a,b) => a.sort - b.sort);
                const generalUrl = (general.find(i => i.isPrimary) ?? general.find(i => i.angle === "FRONT") ?? general[0])?.url ?? null;

                const diams = uniq(w.sizes.map(s => s.diameterIn));

                return (
                  <WheelCard
                    key={w.id}
                    slug={w.slug}
                    name={w.name}
                    manufacturing={w.manufacturing}
                    sizesText={sizesLabel(diams)}
                    finishes={w.finishes.map(f => ({ id: f.id, name: f.name, hex: f.hex ?? "#ddd" }))}
                    imagesByFinish={byFinish}
                    fallbackImage={generalUrl}
                  />
                );
              })}
              {wheels.length === 0 && (
                <div className="col-span-full text-center text-neutral-500 py-8">
                  Sem produtos nesta categoria ainda.
                </div>
              )}
            </div>
          </section>
        );
      })}
    </div>
    <Footer />
    </>
  );
}
