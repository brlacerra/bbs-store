// app/dev/cars/page.tsx
import { PrismaClient } from "@prisma/client";
import Link from "next/link";

const prisma = new PrismaClient();

export default async function DevCarsList() {
  const cars = await prisma.car.findMany({
    include: {
      wheel: true,
      images: { orderBy: [{ createdAt: "asc" }], take: 1 },
    },
    orderBy: [{ createdAt: "desc" }],
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <h1 className="text-2xl font-semibold">DEV • Cars</h1>

      {!cars.length && (
        <div className="text-neutral-600">Nenhum carro encontrado. Rode o seed.</div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {cars.map((c) => {
          const cover = c.images[0]?.url ?? null;
          return (
            <Link
              key={c.id}
              href={`/dev/cars/${c.id}`}
              className="group border rounded-2xl overflow-hidden hover:shadow-md transition"
            >
              <div className="aspect-[4/3] bg-neutral-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {cover ? (
                  <img src={cover} alt={`${c.name} ${c.year}`} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full grid place-content-center text-sm text-neutral-500">
                    Sem imagem
                  </div>
                )}
              </div>
              <div className="p-4 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-lg font-medium">
                    {c.name} <span className="text-neutral-500 text-base">({c.year})</span>
                  </div>
                </div>
                <div className="text-sm text-neutral-700">
                  Roda: {c.wheel?.name ?? "—"}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
