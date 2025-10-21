// scripts/seed-wheel.ts
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  // opcional: zera dados desta roda (útil durante ajustes)
  // await prisma.wheel.deleteMany({ where: { slug: "bbs-lm" } });
  // await prisma.threeDAsset.deleteMany({ where: { fileUrl: "/models/bbs_lm.glb" } });

  const lmGlb = await prisma.threeDAsset.create({
    data: { fileUrl: "/models/bbs_super-rs.glb", preview: "/images/wheels/super-rs/thumb.jpg" },
  });

  const wheel = await prisma.wheel.create({
    data: {
      name: "SR",
      slug: "bbs-sr",
      category: "PERFORMANCE",
      manufacturing: "FUNDICAO",
      basePrice: "4299.00",
      nominalWeightKg: "12.90",
      techDescription: "Eles podem até copiar, mas nunca chegarão perto do original.",
      description: "Cores inéditas, conjuntos únicos",
      threeDAssetId: lmGlb.id,
      finishes: {
        create: [
          { name: "Cinza Cetim", hex: "#808080", isDefault: true, priceAdj: "0.00" },
          { name: "Preto Diamantado", hex: "#111111", priceAdj: "1050.00" },
        ],
      },
      sizes: {
        create: [
            { diameterIn: 16, widthIn: "10.90",  priceAdj: "0", weightKg: "12.90" },
            { diameterIn: 17, widthIn: "11.40",  priceAdj: "0", weightKg: "13.20" },
            { diameterIn: 18, widthIn: "11.90",  priceAdj: "0", weightKg: "13.90" },
            { diameterIn: 19, widthIn: "12.50",  priceAdj: "0", weightKg: "14.40" },
        ],
      },
    },
    include: { finishes: true, sizes: true },
  });

  const cinza  = wheel.finishes.find(f => f.name === "Cinza Cetim");
  const preto = wheel.finishes.find(f => f.name === "Preto Diamantado");

  await prisma.wheelImage.createMany({
    data: [
      // PRATA
      {
        wheelId: wheel.id,
        finishId: cinza?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/sr/front/cinza.png",
        alt: "BBS SR Cinza Cetim frontal",
        sort: 0,
        isPrimary: true,
      },
      {
        wheelId: wheel.id,
        finishId: cinza?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/sr/diag/cinza.jpg",
        alt: "BBS SR Cinza Cetim  diagonal",
        sort: 1,
        isPrimary: false,
      },

      // DOURADO
      {
        wheelId: wheel.id,
        finishId: preto?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/sr/front/pretodiamantado.png",
        alt: "BBS SR Preto Diamantado frontal",
        sort: 2,
        isPrimary: false,
      },
      {
        wheelId: wheel.id,
        finishId: preto?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/sr/diag/pretodiamantado.jpg",
        alt: "BBS SR Preto Diamantado diagonal",
        sort: 3,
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
