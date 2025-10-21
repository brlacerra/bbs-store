// scripts/seed-wheel.ts
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
    const slug = "ch-r";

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
      name: "CH-R",
      slug: "ch-r",
      category: "MOTORSPORT",
      manufacturing: "FLOW_FORMING",
      basePrice: "3099.00",
      nominalWeightKg: "9.99",
      techDescription: "Material dedicado a alta performance, com design inspirado em carros de corrida.",
      description: "A jóia da linha Motorsport, leveza, resistência e desempenho.",
      threeDAssetId: lmGlb.id,
      finishes: {
        create: [
          { name: "Prata Brilhante", hex: "#c0c0c0", isDefault: true, priceAdj: "0.00" },
          { name: "Preto Cetim", hex: "#111111", priceAdj: "1050.00" },
          { name: "Cinza Titanio", hex: "#878681", priceAdj: "2350.00" },
          { name: "Preto e Vermelho", hex: "#111111", priceAdj: "2999.00" },
        ],
      },
      sizes: {
        create: [
            { diameterIn: 18, widthIn: "11.90",  priceAdj: "0", weightKg: "13.90" },
            { diameterIn: 19, widthIn: "12.50",  priceAdj: "0", weightKg: "14.40" },
            { diameterIn: 20, widthIn: "12.90",  priceAdj: "455.99", weightKg: "15.00" },
        ],
    },
    },
    include: { finishes: true, sizes: true },
  });

  const prata  = wheel.finishes.find(f => f.name === "Prata Brilhante");
  const preto = wheel.finishes.find(f => f.name === "Preto Cetim");
  const cinza = wheel.finishes.find(f => f.name === "Cinza Titanio");
  const pretoevermelho = wheel.finishes.find(f => f.name === "Preto e Vermelho");

  await prisma.wheelImage.createMany({
    data: [
      // PRATA
      {
        wheelId: wheel.id,
        finishId: prata?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/ch-r/front/prata.png",
        alt: "BBS CH-R Prata Brilhante frontal",
        sort: 0,
        isPrimary: true,
      },
      {
        wheelId: wheel.id,
        finishId: prata?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/ch-r/diag/cinza.jpg",
        alt: "BBS CH-R Prata Brilhante diagonal",
        sort: 1,
        isPrimary: false,
      },

      // DOURADO
      {
        wheelId: wheel.id,
        finishId: preto?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/ch-r/front/preto.png",
        alt: "BBS CH-R Preto Cetim frontal",
        sort: 2,
        isPrimary: false,
      },
      {
        wheelId: wheel.id,
        finishId: preto?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/ch-r/diag/preto.jpg",
        alt: "BBS CH-R Preto Cetim diagonal",
        sort: 3,
        isPrimary: false,
      },

      {
        wheelId: wheel.id,
        finishId: cinza?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/ch-r/front/cinza.png",
        alt: "BBS CH-R Cinza Titânio frontal",
        sort: 4,
        isPrimary: false,
      },
      {
        wheelId: wheel.id,
        finishId: cinza?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/ch-r/diag/cinza.jpg",
        alt: "BBS CH-R Cinza Titânio diagonal",
        sort: 5,
        isPrimary: false,
      },

      {
        wheelId: wheel.id,
        finishId: pretoevermelho?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/ch-r/front/pretoevermelho.png",
        alt: "BBS CH-R Preto e Vermelho frontal",
        sort: 6,
        isPrimary: false,
      },
      {
        wheelId: wheel.id,
        finishId: pretoevermelho?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/ch-r/diag/pretoevermelho.jpg",
        alt: "BBS CH-R Preto e Vermelho diagonal",
        sort: 7,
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