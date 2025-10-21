// app/dev/wheels/page.tsx
import { PrismaClient } from "@prisma/client";
import Link from "next/link";

const prisma = new PrismaClient();

export default async function DevWheelsList() {
  const wheels = await prisma.wheel.findMany({
    include: {
      images: { where: { isPrimary: true }, orderBy: [{ sort: "asc" }], take: 1 },
      sizes: true,
      threeDAsset: true,
    },
    orderBy: [{ createdAt: "desc" }],
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <h1 className="text-2xl font-semibold">DEV • Wheels</h1>

      {!wheels.length && <div className="text-neutral-600">Nenhuma roda encontrada. Rode o seed.</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {wheels.map((w) => {
          const primary = w.images[0]?.url ?? null;
          const uniqSizes = Array.from(new Set(w.sizes.map(s => s.diameterIn))).sort((a,b)=>a-b);
          return (
            <Link
              key={w.id}
              href={`/dev/wheels/${w.slug}`}
              className="group border rounded-2xl overflow-hidden hover:shadow-md transition"
            >
              <div className="aspect-[4/3] bg-neutral-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {primary ? (
                  <img src={primary} alt={w.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full grid place-content-center text-sm text-neutral-500">Sem imagem</div>
                )}
              </div>
              <div className="p-4 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-lg font-medium">{w.name}</div>
                  {w.threeDAsset && (
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                      3D
                    </span>
                  )}
                </div>
                <div className="text-xs uppercase tracking-wide text-neutral-500">
                  {w.category} • {w.manufacturing}
                </div>
                <div className="text-sm text-neutral-700">Tamanhos: {uniqSizes.join(", ") || "—"}</div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
