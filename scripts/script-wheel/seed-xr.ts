// scripts/seed-wheel.ts
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const slug = "xr";

  await prisma.$transaction([
    prisma.wheelImage.deleteMany({ where: { wheel: { slug } } }),
    prisma.wheelSize.deleteMany({ where: { wheel: { slug } } }),
    prisma.wheelFinish.deleteMany({ where: { wheel: { slug } } }),
    prisma.wheel.deleteMany({ where: { slug } }),
  ]);
  const lmGlb = await prisma.threeDAsset.create({
    data: { fileUrl: "/models/ch-r.glb", preview: "/images/wheels/ch-r/thumb.jpg" },
  });

  const wheel = await prisma.wheel.create({
    data: {
      name: "XR",
      slug: "xr",
      category: "MOTORSPORT",
      manufacturing: "FORJADA",
      basePrice: "3699.00",
      nominalWeightKg: "8.30",
      techDescription: "A reinterpretação do design clássico.",
      description: "O charme do classicismo da BBS unido à tecnologia.",
      threeDAssetId: lmGlb.id,
      finishes: {
        create: [
          { name: "Prata Brilhante", hex: "#c0c0c0", isDefault: true, priceAdj: "0.00" },
          { name: "Preto", hex: "#111111", priceAdj: "1050.00" },
          { name: "Bronze Cetim", hex: "#CD7F32", priceAdj: "2999.00" },
        ],
      },
      sizes: {
        create: [
            { diameterIn: 18, widthIn: "11.00",  priceAdj: "0", weightKg: "8.30" },
            { diameterIn: 18, widthIn: "11.90",  priceAdj: "0", weightKg: "9.90" },
            { diameterIn: 19, widthIn: "12.50",  priceAdj: "399.99", weightKg: "10.40" },
            { diameterIn: 20, widthIn: "12.90",  priceAdj: "455.99", weightKg: "11.00" },
        ],
    },
    },
    include: { finishes: true, sizes: true },
  });

  const prata  = wheel.finishes.find(f => f.name === "Prata Brilhante");
  const preto = wheel.finishes.find(f => f.name === "Preto");
  const bronze = wheel.finishes.find(f => f.name === "Bronze Cetim");

  await prisma.wheelImage.createMany({
    data: [
      // PRATA
      {
        wheelId: wheel.id,
        finishId: prata?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/xr/front/prata.png",
        alt: "BBS XR Prata Brilhante frontal",
        sort: 0,
        isPrimary: true,
      },
      {
        wheelId: wheel.id,
        finishId: prata?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/xr/diag/prata.jpg",
        alt: "BBS XR Prata Brilhante diagonal",
        sort: 1,
        isPrimary: false,
      },

      // DOURADO
      {
        wheelId: wheel.id,
        finishId: preto?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/xr/front/preto.png",
        alt: "BBS XR Preto frontal",
        sort: 2,
        isPrimary: false,
      },
      {
        wheelId: wheel.id,
        finishId: preto?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/xr/diag/preto.jpg",
        alt: "BBS XR Preto diagonal",
        sort: 3,
        isPrimary: false,
      },

      {
        wheelId: wheel.id,
        finishId: bronze?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/xr/front/bronze.png",
        alt: "BBS XR Bronze Cetim frontal",
        sort: 4,
        isPrimary: false,
      },
      {
        wheelId: wheel.id,
        finishId: bronze?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/xr/diag/bronze.jpg",
        alt: "BBS XR Bronze Cetim diagonal",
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