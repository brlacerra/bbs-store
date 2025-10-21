// scripts/seed-wheel.ts
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {

  const lmGlb = await prisma.threeDAsset.create({
    data: { fileUrl: "/models/ch-rii.glb", preview: "/images/wheels/ch-rii/thumb.jpg" },
  });

  const wheel = await prisma.wheel.create({
    data: {
      name: "CH-R II",
      slug: "ch-rii",
      category: "MOTORSPORT",
      manufacturing: "FLOW_FORMING",
      basePrice: "4999.00",
      nominalWeightKg: "10.30",
      techDescription: "A CH-R não é o suficiente? Seu carro merece a evolução.",
      description: "A evolução da CH-R, com ainda mais tecnologia e exclusividade.",
      threeDAssetId: lmGlb.id,
      finishes: {
        create: [
            { name: "Preto", hex: "#111111", priceAdj: "1050.00" },
            { name: "Cinza Titânio", hex: "#808080", isDefault: true, priceAdj: "0.00" },
            { name: "Bronze Cetim", hex: "#CD7F32", priceAdj: "2999.00" },
        ],
      },
      sizes: {
        create: [
            { diameterIn: 20, widthIn: "12.90",  priceAdj: "0.00", weightKg: "11.00" },
            { diameterIn: 21, widthIn: "13.40",  priceAdj: "455.99", weightKg: "11.80" },
            { diameterIn: 22, widthIn: "13.90",  priceAdj: "455.99", weightKg: "12.20" },
        ],
    },
    },
    include: { finishes: true, sizes: true },
  });

  const preto = wheel.finishes.find(f => f.name === "Preto");
  const cinza  = wheel.finishes.find(f => f.name === "Cinza Titânio");
  const bronze = wheel.finishes.find(f => f.name === "Bronze Cetim");

  await prisma.wheelImage.createMany({
    data: [
      // PRATA
      {
        wheelId: wheel.id,
        finishId: preto?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/ch-rii/front/preto.png",
        alt: "BBS CH-R II Preto frontal",
        sort: 0,
        isPrimary: true,
      },
      {
        wheelId: wheel.id,
        finishId: preto?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/ch-rii/diag/preto.jpg",
        alt: "BBS CH-R II Preto diagonal",
        sort: 1,
        isPrimary: false,
      },

      // DOURADO
      {
        wheelId: wheel.id,
        finishId: cinza?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/ch-rii/front/cinza.png",
        alt: "BBS CH-R II Cinza Titânio frontal",
        sort: 2,
        isPrimary: false,
      },
      {
        wheelId: wheel.id,
        finishId: cinza?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/ch-rii/diag/cinza.jpg",
        alt: "BBS CH-R II Cinza Titânio diagonal",
        sort: 3,
        isPrimary: false,
      },

      {
        wheelId: wheel.id,
        finishId: bronze?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/ch-rii/front/bronze.png",
        alt: "BBS CH-R II Bronze Cetim frontal",
        sort: 4,
        isPrimary: false,
      },
      {
        wheelId: wheel.id,
        finishId: bronze?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/xr/ch-rii/bronze.jpg",
        alt: "BBS CH-R II Bronze Cetim diagonal",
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