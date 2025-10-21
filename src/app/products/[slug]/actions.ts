"use server";

import { PrismaClient } from "@prisma/client";
import { auth } from "@/auth";

const prisma = new PrismaClient();

type Payload = { wheelId: number; finishId?: number; sizeId?: number; qty?: number };

export async function addToCartAction({ wheelId, finishId, sizeId, qty = 1 }: Payload) {
  try {
    const session = await auth();
    const userId = session?.user?.id as string | undefined;
    if (!userId) {
      return { ok: false, reason: "unauthenticated" as const };
    }

    let cart = await prisma.cart.findFirst({ where: { userId } });
    if (!cart) {
      cart = await prisma.cart.create({ data: { userId } });
    }

    const existingItem = await prisma.cartItem.findFirst({
      where: {
        cartId: cart.id,
        wheelId,
        finishId: finishId ?? null,
        sizeId: sizeId ?? null,
      },
    });

    if (existingItem) {
      await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + Math.max(1, qty) },
      });
    } else {
      await prisma.cartItem.create({
        data: {
          cartId: cart.id,
          wheelId,
          finishId: finishId ?? null,
          sizeId: sizeId ?? null,
          quantity: Math.max(1, qty),
        },
      });
    }

    return { ok: true };
  } catch (err) {
    console.error("[addToCartAction] error:", err);
    return { ok: false };
  }
}
