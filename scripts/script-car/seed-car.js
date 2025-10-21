const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const bbs_lm = await prisma.wheel.findUnique({ where: { slug: "bbs-lm" } });
  if (!bbs_lm) throw new Error("Wheel bbs-lm não encontrada");

  const bbs_super_rs = await prisma.wheel.findUnique({ where: { slug: "bbs-super-rs" } });
  if (!bbs_super_rs) throw new Error("Wheel bbs-super-rs não encontrada");

  const bbs_cir_r = await prisma.wheel.findUnique({ where: { slug: "bbs-cir-r" } });
  if (!bbs_cir_r) throw new Error("Wheel bbs-cir-r não encontrada");

  const bbs_fi_r = await prisma.wheel.findUnique({ where: { slug: "bbs-fi-r" } });
  if (!bbs_fi_r) throw new Error("Wheel bbs-fi-r não encontrada");

  const bbs_sr = await prisma.wheel.findUnique({ where: { slug: "bbs-sr" } });
  if (!bbs_sr) throw new Error("Wheel bbs-sr não encontrada");

  const ch_r = await prisma.wheel.findUnique({ where: { slug: "ch-r" } });
  if (!ch_r) throw new Error("Wheel ch-r não encontrada");

  const xr = await prisma.wheel.findUnique({ where: { slug: "xr" } });
  if (!xr) throw new Error("Wheel xr não encontrada");

  const ch_rii = await prisma.wheel.findUnique({ where: { slug: "ch-rii" } });
  if (!ch_rii) throw new Error("Wheel ch-rii não encontrada");

  const tl_a = await prisma.wheel.findUnique({ where: { slug: "tl-a" } });
  if (!tl_a) throw new Error("Wheel tl-a não encontrada");

  const sx = await prisma.wheel.findUnique({ where: { slug: "sx" } });
  if (!sx) throw new Error("Wheel sx não encontrada");

  const cc_r = await prisma.wheel.findUnique({ where: { slug: "cc-r" } });
  if (!cc_r) throw new Error("Wheel cc-r não encontrada");

  await prisma.car.create({
    data: {
      name: "Chevrolet Corvette C8 Y2XC",
      year: 2024,
      wheelId: bbs_cir_r.id,
      images: {
        create: [
          { url: "/images/cars/chevrolet-corvette-c8/1.webp" },
          { url: "/images/cars/chevrolet-corvette-c8/2.webp" },
          { url: "/images/cars/chevrolet-corvette-c8/3.webp" },
          { url: "/images/cars/chevrolet-corvette-c8/4.webp" },
          { url: "/images/cars/chevrolet-corvette-c8/5.webp" },
          { url: "/images/cars/chevrolet-corvette-c8/6.webp" },
        ],
      },
    },
  });

  console.log("✅ Carro cadastrado!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
