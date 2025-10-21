// scripts/seed-wheel.ts
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  // opcional: zera dados desta roda (útil durante ajustes)
  // await prisma.wheel.deleteMany({ where: { slug: "bbs-lm" } });
  // await prisma.threeDAsset.deleteMany({ where: { fileUrl: "/models/bbs_lm.glb" } });

  const lmGlb = await prisma.threeDAsset.create({
    data: { fileUrl: "/models/bbs_cir.glb", preview: "/images/wheels/cir/thumb.jpg" },
  });

  const wheel = await prisma.wheel.create({
    data: {
      name: "FI-R",
      slug: "bbs-fi-r",
      category: "CLASSIC",
      manufacturing: "FORJADA",
      basePrice: "5999.00",
      nominalWeightKg: "7.80",
      techDescription: "Mínima massa, máxima estabilidade.",
      description: "Peso/potencia nunca foi tão importante.",
      threeDAssetId: lmGlb.id,
      finishes: {
        create: [
          { name: "Prata Platina", hex: "#C0C0C0", isDefault: true, priceAdj: "0.00" },
          { name: "Preto Cetim", hex: "#111111", priceAdj: "350.00" },
          { name: "Bronze", hex: "#CD7F32", priceAdj: "550.00" },
        ],
      },
      sizes: {
        create: [
          { diameterIn: 19, widthIn: "8.5", isDefault: true, priceAdj: "1500.00", weightKg: "10.00" },
          { diameterIn: 21, widthIn: "9.0",  priceAdj: "2000.00", weightKg: "10.80" },
        ],
      },
    },
    include: { finishes: true, sizes: true },
  });

  const prata  = wheel.finishes.find(f => f.name === "Prata Platina");
  const preto  = wheel.finishes.find(f => f.name === "Preto Cetim");
  const bronze = wheel.finishes.find(f => f.name === "Bronze");

  await prisma.wheelImage.createMany({
    data: [
      // PRATA
      {
        wheelId: wheel.id,
        finishId: prata?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/fi-r/front/prata.png",
        alt: "BBS FI-R Prata Platina frontal",
        sort: 0,
        isPrimary: true,
      },
      {
        wheelId: wheel.id,
        finishId: prata?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/fi-r/diag/prata.jpg",
        alt: "BBS FI-R Prata Platina diagonal",
        sort: 1,
        isPrimary: false,
      },

      // PRETO
      {
        wheelId: wheel.id,
        finishId: preto?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/fi-r/front/preto.png",
        alt: "BBS FI-R Preto Cetim frontal",
        sort: 2,
        isPrimary: false,
      },
      {
        wheelId: wheel.id,
        finishId: preto?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/fi-r/diag/preto.jpg",
        alt: "BBS FI-R Preto Cetim diagonal",
        sort: 3,
        isPrimary: false,
      },

      // DOURADO
      {
        wheelId: wheel.id,
        finishId: bronze?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/fi-r/front/cobre.png",
        alt: "BBS FI-R bronze frontal",
        sort: 4,
        isPrimary: false,
      },
      {
        wheelId: wheel.id,
        finishId: bronze?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/fi-r/diag/cobre.jpg",
        alt: "BBS FI-R bronze diagonal",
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
