import type { Wheel, WheelFinish, WheelSize } from "@prisma/client";

export function computeUnitPrice(p: {
  wheel: Pick<Wheel, "basePrice">;
  finish?: Pick<WheelFinish, "priceAdj"> | null;
  size?: Pick<WheelSize, "priceAdj"> | null;
}) {
  const base = Number(p.wheel.basePrice);
  const finishAdj = p.finish?.priceAdj ? Number(p.finish.priceAdj) : 0;
  const sizeAdj = p.size?.priceAdj ? Number(p.size.priceAdj) : 0;
  return base + finishAdj + sizeAdj;
}

export function subtotalFromCartItems(items: Array<{
  quantity: number;
  wheel: Pick<Wheel, "basePrice">;
  finish?: Pick<WheelFinish, "priceAdj"> | null;
  size?: Pick<WheelSize, "priceAdj"> | null;
}>) {
  return items.reduce((acc, it) => acc + computeUnitPrice(it) * it.quantity, 0);
}
