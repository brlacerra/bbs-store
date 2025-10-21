// scripts/seed-wheel.ts
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  // opcional: zera dados desta roda (útil durante ajustes)
  // await prisma.wheel.deleteMany({ where: { slug: "bbs-lm" } });
  // await prisma.threeDAsset.deleteMany({ where: { fileUrl: "/models/bbs_lm.glb" } });

  const lmGlb = await prisma.threeDAsset.create({
    data: { fileUrl: "/models/bbs_lm.glb", preview: "/images/wheels/lm/thumb.jpg" },
  });

  const wheel = await prisma.wheel.create({
    data: {
      name: "LM",
      slug: "bbs-lm",
      category: "CLASSIC",
      manufacturing: "FORJADA",
      basePrice: "8999.00",
      nominalWeightKg: "8.30",
      techDescription: "Roda forjada com foco em rigidez e baixo peso.",
      description: "Clássico atemporal da BBS.",
      threeDAssetId: lmGlb.id,
      finishes: {
        create: [
          { name: "Prata Brilhante", hex: "#C0C0C0", isDefault: true, priceAdj: "0.00" },
          { name: "Preto Diamante", hex: "#111111", priceAdj: "350.00" },
          { name: "Dourado", hex: "#D4AF37", priceAdj: "550.00" },
        ],
      },
      sizes: {
        create: [
          { diameterIn: 17, widthIn: "8.5", isDefault: true, priceAdj: "0.00", weightKg: "8.30" },
          { diameterIn: 19, widthIn: "8.5", priceAdj: "1500.00", weightKg: "10.00" },
          { diameterIn: 20, widthIn: "9.0",  priceAdj: "2000.00", weightKg: "10.80" },
        ],
      },
    },
    include: { finishes: true, sizes: true },
  });

  const prata  = wheel.finishes.find(f => f.name === "Prata Brilhante");
  const preto  = wheel.finishes.find(f => f.name === "Preto Diamante");
  const dourado = wheel.finishes.find(f => f.name === "Dourado");

  await prisma.wheelImage.createMany({
    data: [
      // PRATA
      {
        wheelId: wheel.id,
        finishId: prata?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/lm/front/prata.png",
        alt: "BBS LM Prata Brilhante frontal",
        sort: 0,
        isPrimary: true,
      },
      {
        wheelId: wheel.id,
        finishId: prata?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/lm/diag/prata.jpg",
        alt: "BBS LM Prata Brilhante diagonal",
        sort: 1,
        isPrimary: false,
      },

      // PRETO
      {
        wheelId: wheel.id,
        finishId: preto?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/lm/front/preto.png",
        alt: "BBS LM Preto Diamante frontal",
        sort: 2,
        isPrimary: false,
      },
      {
        wheelId: wheel.id,
        finishId: preto?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/lm/diag/preto.jpg",
        alt: "BBS LM Preto Diamante diagonal",
        sort: 3,
        isPrimary: false,
      },

      // DOURADO
      {
        wheelId: wheel.id,
        finishId: dourado?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/lm/front/dourado.png",
        alt: "BBS LM Dourado frontal",
        sort: 4,
        isPrimary: false,
      },
      {
        wheelId: wheel.id,
        finishId: dourado?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/lm/diag/dourado.jpg",
        alt: "BBS LM Dourado diagonal",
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
