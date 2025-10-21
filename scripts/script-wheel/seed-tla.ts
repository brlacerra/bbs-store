// scripts/seed-wheel.ts
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {

  const lmGlb = await prisma.threeDAsset.create({
    data: { fileUrl: "/models/tl-a.glb", preview: "/images/wheels/tl-a/thumb.jpg" },
  });

  const wheel = await prisma.wheel.create({
    data: {
      name: "TL-A",
      slug: "tl-a",
      category: "UTILITY",
      manufacturing: "FUNDICAO",
      basePrice: "6229.00",
      nominalWeightKg: "20.20",
      techDescription: "Especialmente desenvolvida para veículos OFF-ROAD e SUVs.",
      description: "Que os seus padrões de aventura sejam acompanhados pela classe da BBS.",
      threeDAssetId: lmGlb.id,
      finishes: {
        create: [
            { name: "Preto Cetim", hex: "#111111", priceAdj: "1050.00" },
            { name: "Prata Cetim", hex: "#808080", isDefault: true, priceAdj: "0.00" },
            { name: "Bronze", hex: "#CD7F32", priceAdj: "2999.00" },
        ],
      },
      sizes: {
        create: [
            { diameterIn: 20, widthIn: "12.90",  priceAdj: "0.00", weightKg: "20.20" },
        ],
    },
    },
    include: { finishes: true, sizes: true },
  });

  const preto = wheel.finishes.find(f => f.name === "Preto Cetim");
  const prata  = wheel.finishes.find(f => f.name === "Prata Cetim");
  const bronze = wheel.finishes.find(f => f.name === "Bronze");

  await prisma.wheelImage.createMany({
    data: [
      // PRATA
      {
        wheelId: wheel.id,
        finishId: preto?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/tl-a/front/preto.png",
        alt: "BBS TL-A Preto Cetim frontal",
        sort: 0,
        isPrimary: true,
      },
      {
        wheelId: wheel.id,
        finishId: preto?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/tl-a/diag/preto.jpg",
        alt: "BBS TL-A Preto Cetim diagonal",
        sort: 1,
        isPrimary: false,
      },

      // DOURADO
      {
        wheelId: wheel.id,
        finishId: prata?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/tl-a/front/prata.png",
        alt: "BBS TL-A Prata Cetim frontal",
        sort: 2,
        isPrimary: false,
      },
      {
        wheelId: wheel.id,
        finishId: prata?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/tl-a/diag/prata.jpg",
        alt: "BBS TL-A Prata Cetim diagonal",
        sort: 3,
        isPrimary: false,
      },

      {
        wheelId: wheel.id,
        finishId: bronze?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/tl-a/front/bronze.png",
        alt: "BBS TL-A Bronze frontal",
        sort: 4,
        isPrimary: false,
      },
      {
        wheelId: wheel.id,
        finishId: bronze?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/tl-a/diag/bronze.jpg",
        alt: "BBS TL-A Bronze diagonal",
        sort: 5,
        isPrimary: false,
      },
    ],
  });

  console.log("Seed concluído:", { wheel: wheel.slug });
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });