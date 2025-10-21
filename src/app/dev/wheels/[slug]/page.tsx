// app/dev/wheels/[slug]/page.tsx
import { PrismaClient } from "@prisma/client";
import Link from "next/link";

const prisma = new PrismaClient();

function dedupe<T>(arr: T[]) {
  return Array.from(new Set(arr));
}

export default async function DevWheelDetail({ params }: { params: { slug: string } }) {
  const wheel = await prisma.wheel.findUnique({
    where: { slug: params.slug },
    include: {
      images: { orderBy: [{ sort: "asc" }] },
      finishes: { orderBy: [{ isDefault: "desc" }] },
      sizes: { orderBy: [{ diameterIn: "asc" }] },
      threeDAsset: true,
    },
  });

  if (!wheel) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="text-red-600">Roda não encontrada</div>
        <Link href="/dev/wheels" className="underline text-sm">Voltar</Link>
      </div>
    );
  }

  // Checagens rápidas
  const hasPrimary = wheel.images.some(i => i.isPrimary);
  const hasDefaultFinish = wheel.finishes.some(f => f.isDefault);
  const duplicateSizes = (() => {
    const keys = wheel.sizes.map(s => `${s.diameterIn}:${s.widthIn ?? "-"}`);
    return keys.length !== dedupe(keys).length;
  })();

  // Agrupa imagens por acabamento
  const byFinish: Record<string, typeof wheel.images> = {};
  for (const img of wheel.images) {
    const key = String(img.finishId ?? "general");
    (byFinish[key] ??= []).push(img);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">DEV • {wheel.name}</h1>
        <Link href="/dev/wheels" className="text-sm underline">Voltar</Link>
      </div>

      {/* Status */}
      <div className="grid md:grid-cols-3 gap-3">
        <div className={`p-3 rounded-xl border ${hasPrimary ? "border-emerald-300 bg-emerald-50" : "border-amber-300 bg-amber-50"}`}>
          <div className="text-sm font-medium">Imagem primária</div>
          <div className="text-sm">{hasPrimary ? "OK" : "Falta marcar isPrimary em alguma imagem"}</div>
        </div>
        <div className={`p-3 rounded-xl border ${hasDefaultFinish ? "border-emerald-300 bg-emerald-50" : "border-amber-300 bg-amber-50"}`}>
          <div className="text-sm font-medium">Acabamento padrão</div>
          <div className="text-sm">{hasDefaultFinish ? "OK" : "Falta marcar isDefault em um acabamento"}</div>
        </div>
        <div className={`p-3 rounded-xl border ${!duplicateSizes ? "border-emerald-300 bg-emerald-50" : "border-rose-300 bg-rose-50"}`}>
          <div className="text-sm font-medium">Duplicatas de tamanho</div>
          <div className="text-sm">{!duplicateSizes ? "Sem duplicatas" : "Existem tamanhos repetidos (diameter/width)"}</div>
        </div>
      </div>

      {/* Info básica */}
      <div className="rounded-2xl border p-4">
        <div className="text-sm text-neutral-600">
          Slug: <span className="font-mono">{wheel.slug}</span>
        </div>
        <div className="text-sm">Categoria: {wheel.category} • Fabricação: {wheel.manufacturing}</div>
        <div className="text-sm">Preço base: R$ {Number(wheel.basePrice).toFixed(2)}</div>
        {wheel.nominalWeightKg && <div className="text-sm">Peso nominal: {Number(wheel.nominalWeightKg).toFixed(2)} kg</div>}
        {wheel.threeDAsset && (
          <div className="text-sm">3D: <span className="font-mono">{wheel.threeDAsset.fileUrl}</span></div>
        )}
      </div>

      {/* Acabamentos */}
      <div className="rounded-2xl border p-4 space-y-2">
        <div className="text-sm font-medium">Acabamentos</div>
        <div className="flex flex-wrap gap-2">
          {wheel.finishes.map((f) => (
            <div key={f.id} className={`px-3 py-2 rounded-xl border text-sm ${f.isDefault ? "border-black" : "border-neutral-300"}`} title={f.name}>
              <span className="inline-block w-4 h-4 rounded-full mr-2 align-middle" style={{ background: f.hex ?? "#ddd" }} />
              {f.name}{f.priceAdj ? ` (+R$ ${Number(f.priceAdj).toFixed(2)})` : ""}
            </div>
          ))}
          {!wheel.finishes.length && <div className="text-sm text-neutral-500">Nenhum</div>}
        </div>
      </div>

      {/* Tamanhos */}
      <div className="rounded-2xl border p-4 space-y-2">
        <div className="text-sm font-medium">Tamanhos</div>
        <div className="flex flex-wrap gap-2">
          {wheel.sizes.map((s) => (
            <div key={s.id} className={`px-3 py-2 rounded-xl border text-sm ${s.isDefault ? "border-black" : "border-neutral-300"}`}>
              {s.diameterIn}"{s.widthIn ? ` x ${s.widthIn}` : ""}{s.priceAdj ? ` (+R$ ${Number(s.priceAdj).toFixed(2)})` : ""}
              {s.weightKg ? ` • ${Number(s.weightKg).toFixed(2)} kg` : ""}
            </div>
          ))}
          {!wheel.sizes.length && <div className="text-sm text-neutral-500">Nenhum</div>}
        </div>
      </div>

      {/* Galerias por acabamento */}
      <div className="space-y-6">
        {Object.entries(byFinish).map(([key, imgs]) => (
          <div key={key} className="rounded-2xl border p-4">
            <div className="text-sm font-medium mb-2">
              {key === "general" ? "Imagens gerais" : `Imagens do acabamento ID ${key}`}
            </div>
            {imgs.length ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {imgs.map((img) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={img.id}
                    src={img.url}
                    alt={img.alt ?? ""}
                    className={`aspect-square object-cover rounded-lg border ${img.isPrimary ? "border-black" : "border-neutral-300"}`}
                    title={`${img.angle} • sort ${img.sort}${img.isPrimary ? " • PRIMARY" : ""}`}
                  />
                ))}
              </div>
            ) : (
              <div className="text-sm text-neutral-500">Sem imagens</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
