import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "Auth required" }, { status: 401 });

  const url = new URL(req.url);
  const page = Math.max(1, Number(url.searchParams.get("page") ?? 1));
  const pageSize = Math.min(100, Math.max(1, Number(url.searchParams.get("pageSize") ?? 25)));
  const skip = (page - 1) * pageSize;

  const [rows, total] = await prisma.$transaction([
    prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      skip,
      take: pageSize,
      select: {
        id: true,
        createdAt: true,
        status: true,      
        total: true,       
        currency: true,
      },
    }),
    prisma.order.count({ where: { userId } }),
  ]);

  const items = rows.map((o) => {
    const status = o.status === "CANCELLED" ? "CANCELED" : o.status;
    const totalCents = Math.round(Number(o.total) * 100);
    const number = `#${String(o.id).padStart(6, "0")}`;
    return {
      id: String(o.id),               
      number,
      createdAt: o.createdAt.toISOString(),
      status,                          
      totalCents,
      currency: o.currency ?? "BRL",
    };
  });

  return NextResponse.json({
    items,
    page,
    pageSize,
    total,
  });
}
