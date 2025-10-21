import { PrismaClient } from "@prisma/client";
import Navbar from "@/app/components/Navbar/Navbar.server";
import Footer from "@/app/components/Footer/page";
import ProductConfigurator from "@/app/components/product/ProductConfigurator";
import { addToCartAction } from "./actions";
import { notFound } from "next/navigation";

const prisma = new PrismaClient();

type PageProps = { params: Promise<{ slug: string }> };

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);

  const wheel = await prisma.wheel.findUnique({
    where: { slug: decodedSlug },
    include: {
      finishes: true,
      sizes: true,
      images: true,
    },
  });

  if (!wheel) return notFound();

  const diagonalByFinish: Record<string, string> = {};
  const frontByFinish: Record<string, string> = {};

  for (const f of wheel.finishes) {
    const imgs = wheel.images
      .filter(i => i.finishId === f.id)
      .sort((a, b) => a.sort - b.sort);

    const diag =
      imgs.find(i => i.isPrimary && i.angle === "DIAGONAL") ??
      imgs.find(i => i.angle === "DIAGONAL") ??
      imgs.find(i => i.isPrimary) ??
      imgs[0];

    const front =
      imgs.find(i => i.isPrimary && i.angle === "FRONT") ??
      imgs.find(i => i.angle === "FRONT") ??
      imgs.find(i => i.isPrimary) ??
      imgs[0];

    if (diag?.url) diagonalByFinish[String(f.id)] = diag.url;
    if (front?.url) frontByFinish[String(f.id)] = front.url;
  }

  const general = wheel.images
    .filter(i => !i.finishId)
    .sort((a, b) => a.sort - b.sort);

  const fallbackDiagonal =
    general.find(i => i.isPrimary && i.angle === "DIAGONAL")?.url ??
    general.find(i => i.angle === "DIAGONAL")?.url ??
    general.find(i => i.isPrimary)?.url ??
    general[0]?.url ??
    null;

  const fallbackFront =
    general.find(i => i.isPrimary && i.angle === "FRONT")?.url ??
    general.find(i => i.angle === "FRONT")?.url ??
    general.find(i => i.isPrimary)?.url ??
    general[0]?.url ??
    null;

  const finishes = wheel.finishes.map(f => ({
    id: f.id,
    name: f.name,
    hex: f.hex ?? "#ddd",
    isDefault: !!f.isDefault,
    priceAdj: Number(f.priceAdj ?? 0),
  }));

    const sizes = wheel.sizes.map((s) => ({
    id: s.id,
    diameterIn: Number(s.diameterIn), 
    widthIn: s.widthIn === null ? null : Number(s.widthIn), 
    isDefault: !!s.isDefault,
    priceAdj: Number(s.priceAdj ?? 0), 
  }));


  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        <ProductConfigurator
          wheelId={wheel.id}
          name={wheel.name}
          category={wheel.category}
          manufacturing={wheel.manufacturing}
          description={wheel.description ?? ""}
          basePrice={Number(wheel.basePrice ?? 0)}
          finishes={finishes}
          sizes={sizes}
          diagonalByFinish={diagonalByFinish}
          frontByFinish={frontByFinish}
          fallbackDiagonal={fallbackDiagonal}
          fallbackFront={fallbackFront}
          addToCartAction={addToCartAction}
        />
      </main>
      <Footer />
    </>
  );
}
