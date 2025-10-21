// app/dev/cars/[id]/page.tsx
import { PrismaClient } from "@prisma/client";
import Link from "next/link";

const prisma = new PrismaClient();

export default async function DevCarDetail({ params }: { params: { id: string } }) {
  const carId = Number(params.id);
  if (Number.isNaN(carId)) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="text-red-600">ID inválido</div>
        <Link href="/dev/cars" className="underline text-sm">Voltar</Link>
      </div>
    );
  }

  const car = await prisma.car.findUnique({
    where: { id: carId },
    include: {
      wheel: true,
      images: { orderBy: [{ createdAt: "asc" }] },
    },
  });

  if (!car) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="text-red-600">Carro não encontrado</div>
        <Link href="/dev/cars" className="underline text-sm">Voltar</Link>
      </div>
    );
  }

  const hasImages = car.images.length > 0;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">DEV • {car.name} ({car.year})</h1>
        <Link href="/dev/cars" className="text-sm underline">Voltar</Link>
      </div>

      {/* Status */}
      <div className="grid md:grid-cols-3 gap-3">
        <div className={`p-3 rounded-xl border ${hasImages ? "border-emerald-300 bg-emerald-50" : "border-amber-300 bg-amber-50"}`}>
          <div className="text-sm font-medium">Imagens</div>
          <div className="text-sm">{hasImages ? `${car.images.length} imagem(ns)` : "Faltam imagens"}</div>
        </div>
        <div className={`p-3 rounded-xl border ${car.wheel ? "border-emerald-300 bg-emerald-50" : "border-rose-300 bg-rose-50"}`}>
          <div className="text-sm font-medium">Roda vinculada</div>
          <div className="text-sm">{car.wheel ? car.wheel.name : "Não vinculada"}</div>
        </div>
        <div className="p-3 rounded-xl border bg-neutral-50">
          <div className="text-sm font-medium">IDs</div>
          <div className="text-sm">Car ID: <span className="font-mono">{car.id}</span></div>
          {car.wheel && (
            <div className="text-sm">Wheel ID: <span className="font-mono">{car.wheelId}</span></div>
          )}
        </div>
      </div>

      {/* Info básica */}
      <div className="rounded-2xl border p-4 space-y-1">
        <div className="text-sm">Nome: <strong>{car.name}</strong></div>
        <div className="text-sm">Ano: {car.year}</div>
        <div className="text-sm">
          Roda: {car.wheel ? (
            <Link href={`/dev/wheels/${car.wheel.slug}`} className="underline">
              {car.wheel.name}
            </Link>
          ) : "—"}
        </div>
      </div>

      {/* Galeria */}
      <div className="rounded-2xl border p-4">
        <div className="text-sm font-medium mb-2">Galeria</div>
        {car.images.length ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {car.images.map((img) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={img.id}
                src={img.url}
                alt={img.url.split("/").pop() ?? ""}
                className="aspect-square object-cover rounded-lg border border-neutral-300"
              />
            ))}
          </div>
        ) : (
          <div className="text-sm text-neutral-500">Sem imagens</div>
        )}
      </div>
    </div>
  );
}
