"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

interface MergeCartProps {
  userId?: string;        
  sessionId: string | null;
}
export const runtime = "nodejs";

export async function mergeCartOnLogin({ userId, sessionId }: MergeCartProps) {
  if (!sessionId) return;

  let finalUserId = userId;
  if (!finalUserId) {
    const session = await auth();
    finalUserId = (session?.user as any)?.id;
  }
  if (!finalUserId) return;

  const cartSession = await prisma.cart.findUnique({
    where: { sessionId },
    include: { items: true },
  });
  if (!cartSession || cartSession.items.length === 0) return;

  const cartUser = await prisma.cart.upsert({
    where: { userId: finalUserId },
    update: {},
    create: { userId: finalUserId },
    include: { items: true },
  });

  const key = (i: { wheelId: number; finishId: number | null; sizeId: number | null }) =>
    `${i.wheelId}|${i.finishId ?? "null"}|${i.sizeId ?? "null"}`;

  const existing = new Map(
    cartUser.items.map(i => [key(i), i])
  );

  for (const it of cartSession.items) {
    const k = key(it);
    const found = existing.get(k);
    if (found) {
      await prisma.cartItem.update({
        where: { id: found.id },
        data: { quantity: found.quantity + it.quantity },
      });
    } else {
      const created = await prisma.cartItem.create({
        data: {
          cartId: cartUser.id,
          wheelId: it.wheelId,
          finishId: it.finishId,
          sizeId: it.sizeId,
          quantity: it.quantity,
        },
      });
      existing.set(k, created);
    }
  }

  await prisma.cart.delete({ where: { id: cartSession.id } });
}
