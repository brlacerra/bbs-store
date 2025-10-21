"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { ORDER_STATUSES, type OrderStatus } from "./constants";

const TERMINAL = new Set<OrderStatus>(["DELIVERED", "CANCELLED"]);

export async function updateOrderStatus(orderId: number, nextStatus: OrderStatus) {
  const session = await auth();
  const role = (session?.user as any)?.role;
  if (role !== "ADMIN") {
    return { ok: false, error: "forbidden" as const };
  }

  if (!ORDER_STATUSES.includes(nextStatus)) {
    return { ok: false, error: "invalid-status" as const };
  }

  const order = await prisma.order.findUnique({
    where: { id: orderId },
    select: { id: true, status: true },
  });
  if (!order) {
    return { ok: false, error: "not-found" as const };
  }

  if (TERMINAL.has(order.status) && order.status !== nextStatus) {
    return { ok: false, error: "terminal-state" as const };
  }

  if (order.status === nextStatus) {
    return { ok: true, order: { id: order.id, status: order.status } };
  }

  await prisma.order.update({
    where: { id: orderId },
    data: { status: nextStatus },
  });

  revalidatePath("/admin/orders");
  revalidatePath(`/orders/${orderId}`);

  return { ok: true, order: { id: orderId, status: nextStatus } };
}
