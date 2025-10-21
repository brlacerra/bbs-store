"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { getUserOrSessionFromStore } from "@/lib/get-user-or-session";
import { auth } from "@/auth";

async function getAuthorizedCartId() {
  try {
    const session = await auth();
    const userId = session?.user?.id as string | undefined;
    if (userId) {
      const c = await prisma.cart.findFirst({ where: { userId }, select: { id: true } });
      return c?.id ?? null;
    }
  } catch (e) {
    console.warn("[cart/actions:getAuthorizedCartId:auth-error]", e);
  }

  const store = await cookies();
  const { sessionId } = getUserOrSessionFromStore(store);
  if (sessionId) {
    const c = await prisma.cart.findFirst({ where: { sessionId }, select: { id: true } });
    return c?.id ?? null;
  }

  return null;
}



export async function incrementItem(itemId: number) {
  const cartId = await getAuthorizedCartId();
  if (!cartId) return { ok: false };

  const item = await prisma.cartItem.findFirst({ where: { id: itemId, cartId } });
  if (!item) return { ok: false };

  await prisma.cartItem.update({ where: { id: itemId }, data: { quantity: { increment: 1 } } });
  revalidatePath("/cart");
  return { ok: true };
}

export async function decrementItem(itemId: number) {
  const cartId = await getAuthorizedCartId();
  if (!cartId) return { ok: false };

  const item = await prisma.cartItem.findFirst({ where: { id: itemId, cartId } });
  if (!item) return { ok: false };

  if (item.quantity <= 1) {
    await prisma.cartItem.delete({ where: { id: itemId } });
  } else {
    await prisma.cartItem.update({ where: { id: itemId }, data: { quantity: { decrement: 1 } } });
  }
  revalidatePath("/cart");
  return { ok: true };
}

export async function setItemQty(itemId: number, qty: number) {
  const cartId = await getAuthorizedCartId();
  if (!cartId) return { ok: false };

  const item = await prisma.cartItem.findFirst({ where: { id: itemId, cartId } });
  if (!item) return { ok: false };

  if (qty <= 0) {
    await prisma.cartItem.delete({ where: { id: itemId } });
  } else {
    await prisma.cartItem.update({ where: { id: itemId }, data: { quantity: qty } });
  }
  revalidatePath("/cart");
  return { ok: true };
}

export async function removeItem(itemId: number) {
  const cartId = await getAuthorizedCartId();
  if (!cartId) return { ok: false };

  const item = await prisma.cartItem.findFirst({ where: { id: itemId, cartId } });
  if (!item) return { ok: false };

  await prisma.cartItem.delete({ where: { id: itemId } });
  revalidatePath("/cart");
  return { ok: true };
}

export async function clearCart() {
  const cartId = await getAuthorizedCartId();
  if (!cartId) return { ok: false };

  await prisma.cartItem.deleteMany({ where: { cartId } });
  revalidatePath("/cart");
  return { ok: true };
}
