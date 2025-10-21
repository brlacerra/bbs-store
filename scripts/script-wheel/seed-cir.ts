// scripts/seed-cir.ts
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const slug = "bbs-cir-r";

  // 1) Limpa em ordem segura (imgs -> sizes -> finishes -> wheel)
  await prisma.$transaction([
    prisma.wheelImage.deleteMany({ where: { wheel: { slug } } }),
    prisma.wheelSize.deleteMany({ where: { wheel: { slug } } }),
    prisma.wheelFinish.deleteMany({ where: { wheel: { slug } } }),
    prisma.wheel.deleteMany({ where: { slug } }),
  ]);

  // 2) Cria asset 3D (nome da var só pra não confundir com LM)
  const cirAsset = await prisma.threeDAsset.create({
    data: { fileUrl: "/models/bbs_cir.glb", preview: "/images/wheels/cir/thumb.jpg" },
  });

  // 3) Cria CI-R
  const wheel = await prisma.wheel.create({
    data: {
      name: "CI-R",
      slug,
      category: "PERFORMANCE",
      manufacturing: "FORJADA", // se preferir, troque para "FLOW_FORMING"
      basePrice: "8999.00",
      nominalWeightKg: "8.30",
      techDescription: "Roda forjada com foco em esportividade e desempenho.",
      description: "Feito para você alcançar o máximo desempenho com muito estilo.",
      threeDAssetId: cirAsset.id,
      finishes: {
        create: [
          { name: "Prata Fosco", hex: "#C0C0C0", isDefault: true, priceAdj: "0.00" },
          { name: "Preto Diamante", hex: "#111111", priceAdj: "350.00" },
          { name: "Cobre", hex: "#B87333", priceAdj: "550.00" },
          { name: "Preto com Vermelho", hex: "#111111", priceAdj: "880.00" },
        ],
      },
      sizes: {
        create: [
          { diameterIn: 19, widthIn: "8.5", priceAdj: "1500.00", weightKg: "10.00" },
          { diameterIn: 20, widthIn: "9.0",  priceAdj: "2000.00", weightKg: "10.80" },
          { diameterIn: 21, widthIn: "9.5", isDefault: true, priceAdj: "2100.00", weightKg: "11.30" },
        ],
      },
    },
    include: { finishes: true },
  });

  // ATENÇÃO aos nomes usados no find (precisam bater com os criados acima)
  const prataFosco    = wheel.finishes.find(f => f.name === "Prata Fosco");
  const pretoDiamante = wheel.finishes.find(f => f.name === "Preto Diamante");
  const cobre         = wheel.finishes.find(f => f.name === "Cobre");
  const pretoVermelho = wheel.finishes.find(f => f.name === "Preto com Vermelho");

  // 4) Imagens (coloque os arquivos em /public/images/wheels/ci-r/...)
  await prisma.wheelImage.createMany({
    data: [
      // PRATA FOSCO
      {
        wheelId: wheel.id,
        finishId: prataFosco?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/ci-r/front/prata.png",
        alt: "BBS CI-R Prata Fosco frontal",
        sort: 0,
        isPrimary: true,
      },
      {
        wheelId: wheel.id,
        finishId: prataFosco?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/ci-r/diag/prata.png",
        alt: "BBS CI-R Prata Fosco diagonal",
        sort: 1,
        isPrimary: false,
      },

      // PRETO DIAMANTE
      {
        wheelId: wheel.id,
        finishId: pretoDiamante?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/ci-r/front/preto.png",
        alt: "BBS CI-R Preto Diamante frontal",
        sort: 2,
        isPrimary: false,
      },
      {
        wheelId: wheel.id,
        finishId: pretoDiamante?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/ci-r/diag/preto.png",
        alt: "BBS CI-R Preto Diamante diagonal",
        sort: 3,
        isPrimary: false,
      },

      // COBRE
      {
        wheelId: wheel.id,
        finishId: cobre?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/ci-r/front/cobre.png",
        alt: "BBS CI-R Cobre frontal",
        sort: 4,
        isPrimary: false,
      },
      {
        wheelId: wheel.id,
        finishId: cobre?.id ?? null,
        angle: "DIAGONAL",
        url: "/images/wheels/ci-r/diag/cobre.png",
        alt: "BBS CI-R Cobre diagonal",
        sort: 5,
        isPrimary: false,
      },

      // PRETO COM VERMELHO
      {
        wheelId: wheel.id,
        finishId: pretoVermelho?.id ?? null,
        angle: "FRONT",
        url: "/images/wheels/ci-r/front/pretoevermelho.png",
        alt: "BBS CI-R Preto com Vermelho frontal",
        sort: 6,
        isPrimary: false,
      },
      {
        wheelId: wheel.id,
        finishId: pretoVermelho?.id ?? null, // <-- corrigido (antes estava "cobre")
        angle: "DIAGONAL",
        url: "/images/wheels/ci-r/diag/pretoevermelho.png",
        alt: "BBS CI-R Preto com Vermelho diagonal",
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
  .finally(async () => prisma.$disconnect());
