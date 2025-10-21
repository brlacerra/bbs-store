import { PrismaClient } from "@prisma/client";
import Link from "next/link";
import Navbar from "../components/Navbar/Navbar.server";
import Footer from "../components/Footer/page";
import Image from "next/image";

const prisma = new PrismaClient();

export default async function GalleryPage() {
  const cars = await prisma.car.findMany({
    include: {
      wheel: { select: { name: true, slug: true } },
      images: { orderBy: [{ createdAt: "asc" }], take: 1 },
    },
    orderBy: [{ createdAt: "desc" }],
  });

  return (
    <>
    <Navbar />
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-10">
      <Image
        src="/BBS/sectionimage.jpg"
        alt="Galeria de carros com rodas BBS"
        width={1920}
        height={300}
      />
      <div className="border p-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-center">
          GALERIA
        </h1>
      </div>

      {!cars.length && (
        <div className="text-neutral-600">Nenhum item na galeria ainda.</div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        {cars.map((c) => {
          const cover = c.images[0]?.url ?? null;

          const subtitle = (c as any).finishLabel ?? c.wheel?.name ?? "—";

          return (
            <Link
              key={c.id}
              href={`/gallery/${c.id}`}
              className="group block"
            >
              <div className="overflow-hidden border hover:shadow-md transition">
                <div className="aspect-[16/9] bg-neutral-100">
                  {cover ? (
                    <img
                      src={cover}
                      alt={`${c.name} ${c.year}`}
                      className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform"
                    />
                  ) : (
                    <div className="w-full h-full grid place-content-center text-sm text-neutral-500">
                      Sem imagem
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-5 text-center mb-10">
                <div className="text-[15px] sm:text-base font-semibold tracking-wide uppercase text-neutral-800">
                  {c.name} {c.year ? <span> {c.year}</span> : null}
                </div>
                <div className="mt-2 text-[15px] text-neutral-500">
                  {subtitle}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
    <Footer />
    </>
  );
}
