import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { computeUnitPrice } from "@/lib/pricing";
import { estimateItemWeightKg, getShippingQuote } from "@/lib/shipping";

export async function POST(req: NextRequest) {
  
  const session = await auth();
  const userId = session?.user?.id as string | undefined;
  if (!userId) return NextResponse.json({ error: "Auth required" }, { status: 401 });

  const body = await req.json();
  const addressId = body?.addressId as string | undefined;
  const shippingMethod = (body?.shippingMethod ?? "intl_express") as any;
  const paymentMethod = (body?.paymentMethod ?? "credit_card") as string;


  if (!addressId) {
    return NextResponse.json({ error: "addressId required" }, { status: 400 });
  }

  const [address, cart] = await Promise.all([
    prisma.address.findFirst({ where: { id: addressId, userId }, select: { id: true, country: true, state: true } }),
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

  const order = await prisma.$transaction(async (tx) => {
    const created = await tx.order.create({
      data: {
        userId,
        addressId: address.id,
        status: "CONFIRMED",
        subtotal: subtotal.toFixed(2),
        shippingCost: quote.shippingCost.toFixed(2),
        importTax: quote.importTax.toFixed(2),
        icms: quote.icms.toFixed(2),
        handlingFee: quote.handlingFee.toFixed(2),
        total: quote.total.toFixed(2),
        currency: "BRL",
        shippingMethod: quote.method,
        paymentMethod,
        items: {
          create: cart.items.map((it) => ({
            wheelId: it.wheelId,
            name: it.wheel.name,
            qty: it.quantity,
            unitPrice: computeUnitPrice({ wheel: it.wheel, finish: it.finish, size: it.size }).toFixed(2),
            sizeText: it.size ? `${it.size.diameterIn}${it.size.widthIn ? `x${Number(it.size.widthIn).toFixed(1)}` : ""}` : null,
            finishName: it.finish?.name ?? null,
          })),
        },
        payment: { create: { method: paymentMethod ?? "credit_card", status: "not_charged" } },
        shipment: { create: { method: shippingMethod ?? "intl_express", status: "label_pending", etaMinDays: 12, etaMaxDays: 25 } },
      },
    });

    await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
    return created;
  });

  return NextResponse.json({ orderId: order.id });
}
