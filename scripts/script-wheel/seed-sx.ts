// scripts/seed-wheel.ts
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {

  const lmGlb = await prisma.threeDAsset.create({
    data: { fileUrl: "/models/cc-r.glb", preview: "/images/wheels/cc-r/thumb.jpg" },
  });

  const wheel = await prisma.wheel.create({
    data: {
      name: "CC-R",
      slug: "cc-r",
      category: "UTILITY",
      manufacturing: "FLOW_FORMING",
      basePrice: "4599.00",
      nominalWeightKg: "11.10",
      techDescription: "O sistema C de personalização para seu utilitário.",
      description: "Em breve personalização única, com mais de 15000 combinações.",
      threeDAssetId: lmGlb.id,
      finishes: {
        create: [
            { name: "Preto Brilhante", hex: "#111111", priceAdj: "0.00" },
            { name: "Prata Brilhante", hex: "#808080", isDefault: true, priceAdj: "1299.00" },
            { name: "Prata Diamantada", hex: "#D9D9D9", priceAdj: "2999.00" },
        ],
      },
      sizes: {
        create: [
            { diameterIn: 19, widthIn: "11.60",  priceAdj: "0.00", weightKg: "12.60" },
            { diameterIn: 20, widthIn: "12.40",  priceAdj: "0.00", weightKg: "14.20" },
            { diameterIn: 22, widthIn: "14.40",  priceAdj: "1900.00", weightKg: "15.9" },
        ],
    },
    },
    include: { finishes: true, sizes: true },
  });

  const preto = wheel.finishes.find(f => f.name === "Preto Brilhante");
  const prata  = wheel.finishes.find(f => f.name === "Prata Brilhante");
  const pratadiamantada = wheel.finishes.find(f => f.name === "Prata Diamantada");

  await prisma.wheelImage.createMany({
    data: [
      // PRATA
      {
        wheelId: wheel.id,
        finishId: preto?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/cc-r/front/preto.png",
        alt: "BBS CC-R Preto Brilhante frontal",
        sort: 0,
        isPrimary: true,
      },
      {
        wheelId: wheel.id,
        finishId: preto?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/cc-r/diag/preto.png",
        alt: "BBS CC-R Preto Brilhante diagonal",
        sort: 1,
        isPrimary: false,
      },

      // DOURADO
      {
        wheelId: wheel.id,
        finishId: prata?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/cc-r/front/cinza.png",
        alt: "BBS CC-R Prata Brilhante frontal",
        sort: 2,
        isPrimary: false,
      },
      {
        wheelId: wheel.id,
        finishId: prata?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/cc-r/diag/cinza.png",
        alt: "BBS CC-R Prata Brilhante diagonal",
        sort: 3,
        isPrimary: false,
      },

      {
        wheelId: wheel.id,
        finishId: pratadiamantada?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/cc-r/front/prata.png",
        alt: "BBS CC-R Prata Diamantada frontal",
        sort: 4,
        isPrimary: false,
      },
      {
        wheelId: wheel.id,
        finishId: pratadiamantada?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/cc-r/diag/prata.png",
        alt: "BBS CC-R Prata Diamantada diagonal",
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