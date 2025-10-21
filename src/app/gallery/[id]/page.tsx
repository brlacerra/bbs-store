import { PrismaClient } from "@prisma/client";
import Link from "next/link";
import GalleryCarousel from "@/app/components/GalleryCarousel/page";
import Navbar from "@/app/components/Navbar/Navbar.server";
import Footer from "@/app/components/Footer/page";

const prisma = new PrismaClient();

export default async function GalleryItemPage({ params }: { params: { id: string } }) {
  const carId = Number(params.id);
  if (Number.isNaN(carId)) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-red-600">ID inválido</div>
        <Link href="/gallery" className="text-sm underline">Voltar</Link>
      </div>
    );
  }

  const car = await prisma.car.findUnique({
    where: { id: carId },
    include: {
      images: { orderBy: [{ createdAt: "asc" }] },
      wheel: { select: { id: true, name: true, slug: true } },
    },
  });

  if (!car) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="text-red-600">Item não encontrado</div>
        <Link href="/gallery" className="text-sm underline">Voltar</Link>
      </div>
    );
  }

  const images = car.images.map(i => ({ id: i.id, url: i.url}));

  return (
    <>
    <Navbar/>
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
      <div className="text-sm text-neutral-600">
        <Link href="/gallery" className="underline">Galeria</Link> <span className="px-1">/</span>
        <span>{car.name} ({car.year})</span>
      </div>

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <h1 className="text-4xl font-semibold">{car.name} <span className="text-neutral-500">({car.year})</span></h1>
        {car.wheel?.slug ? (
          <Link
            href={`/products/${car.wheel.slug}`}
            className="inline-flex items-center bg-black justify-center border px-4 py-2 text-sm font-medium hover:bg-neutral-800 text-white transition"
          >
            Ver roda e comprar
          </Link>
        ) : (
          <span className="text-sm text-neutral-500">Roda não vinculada</span>
        )}
      </div>

      <div className=" border p-3">
        {images.length ? (
          <GalleryCarousel images={images} />
        ) : (
          <div className="text-sm text-neutral-500 p-6">Sem imagens</div>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="border p-4 space-y-1">
          <div className="text-sm">Nome: <strong>{car.name}</strong></div>
          <div className="text-sm">Ano: {car.year}</div>
        </div>
        <div className="border p-4 space-y-1">
          <div className="text-sm">Roda: {car.wheel ? (
            <Link href={`/wheels/${car.wheel.slug}`} className="underline">{car.wheel.name}</Link>
          ) : "—"}</div>
          {car.wheel && (
            <div className="text-sm">Wheel slug: <span className="font-mono">{car.wheel.slug}</span></div>
          )}
        </div>
      </div>
    </div>
    <Footer />
    </>
  );
}
