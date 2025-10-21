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
      name: "SUPER RS",
      slug: "bbs-super-rs",
      category: "CLASSIC",
      manufacturing: "FORJADA",
      basePrice: "1299.00",
      nominalWeightKg: "10.90",
      techDescription: "Para os amantes de carros, a Super RS é o exemplo perfeito de classe. Qualidade, beleza e status BBS em seu carro.",
      description: "As mãos de Deus na sua máquina.",
      threeDAssetId: lmGlb.id,
      finishes: {
        create: [
          { name: "Prata Brilhante", hex: "#C0C0C0", isDefault: true, priceAdj: "0.00" },
          { name: "Dourado", hex: "#D4AF37", priceAdj: "550.00" },
        ],
      },
      sizes: {
        create: [
          { diameterIn: 20, widthIn: "10.90",  priceAdj: "0", weightKg: "10.90" },
        ],
      },
    },
    include: { finishes: true, sizes: true },
  });

  const prata  = wheel.finishes.find(f => f.name === "Prata Brilhante");
  const dourado = wheel.finishes.find(f => f.name === "Dourado");

  await prisma.wheelImage.createMany({
    data: [
      // PRATA
      {
        wheelId: wheel.id,
        finishId: prata?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/super-rs/front/prata.png",
        alt: "BBS SUPER RS Prata Brilhante frontal",
        sort: 0,
        isPrimary: true,
      },
      {
        wheelId: wheel.id,
        finishId: prata?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/ruper-rs/diag/prata.jpg",
        alt: "BBS SUPER RS Prata Brilhante diagonal",
        sort: 1,
        isPrimary: false,
      },

      // DOURADO
      {
        wheelId: wheel.id,
        finishId: dourado?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/super-rs/front/dourado.png",
        alt: "BBS SUPER RS Dourado frontal",
        sort: 2,
        isPrimary: false,
      },
      {
        wheelId: wheel.id,
        finishId: dourado?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/super-rs/diag/dourado.jpg",
        alt: "BBS SUPER RS Dourado diagonal",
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
