import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { computeUnitPrice } from "@/lib/pricing";
import { estimateItemWeightKg, getShippingQuote } from "@/lib/shipping";

export async function POST(req: NextRequest) {
  const session = await auth();
  const userId = session?.user?.id as string | undefined;
  if (!userId) return NextResponse.json({ error: "Auth required" }, { status: 401 });

  const body = await req.json().catch(() => null);
  const addressId = body?.addressId as string | undefined;
  const shippingMethod = (body?.shippingMethod ?? "intl_express") as any;

  if (!addressId) {
    return NextResponse.json({ error: "addressId required" }, { status: 400 });
  }

  const [address, cart] = await Promise.all([
    prisma.address.findFirst({ where: { id: addressId, userId }, select: { country: true, state: true } }),
    prisma.cart.findFirst({
      where: { userId },
      include: { items: { include: { wheel: true, finish: true, size: true } } },
    }),
  ]);

  if (!address) return NextResponse.json({ error: "Address not found" }, { status: 404 });
  if (!cart || cart.items.length === 0) return NextResponse.json({ error: "Cart empty" }, { status: 400 });

  const subtotal = cart.items.reduce(
    (acc, it) => acc + computeUnitPrice({ wheel: it.wheel, finish: it.finish, size: it.size }) * it.quantity,
    0
  );
  const totalWeight = cart.items.reduce((acc, it) => {
    const tag = it.size?.diameterIn ? `${it.size.diameterIn}"` : undefined;
    return acc + estimateItemWeightKg(tag) * it.quantity;
  }, 0);

  

  const quote = getShippingQuote({
    subtotalBRL: subtotal,
    totalWeightKg: totalWeight,
    destinationCountry: address.country,
    destinationState: address.state,
    shippingMethod,
  });

  return NextResponse.json({ subtotal: Number(subtotal.toFixed(2)), ...quote });
}
