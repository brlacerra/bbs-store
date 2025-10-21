import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

const AddressBody = z.object({
  label: z.string().optional(),
  recipient: z.string().optional(),
  phone: z.string().optional(),
  street: z.string().min(1),
  number: z.string().optional(),
  complement: z.string().optional(),
  district: z.string().optional(),
  city: z.string().min(1),
  state: z.string().min(1),
  postalCode: z.string().min(1),
  country: z.string().default("BR"),
  isDefault: z.boolean().default(false),
});

export async function GET() {
  const session = await auth();
  const userId = (session?.user as any)?.id as string | undefined;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const items = await prisma.address.findMany({
    where: { userId },
    orderBy: [{ isDefault: "desc" }, { createdAt: "desc" }],
  });

  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  const session = await auth();
  const userId = (session?.user as any)?.id as string | undefined;
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const parsed = AddressBody.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Dados inválidos", details: parsed.error.issues }, { status: 400 });
  }

  const data = parsed.data;

  const created = await prisma.$transaction(async (tx) => {
    if (data.isDefault) {
      await tx.address.updateMany({ where: { userId }, data: { isDefault: false } });
    }

    const addr = await tx.address.create({
      data: {
        userId,
        label: data.label ?? null,
        recipient: data.recipient ?? null,
        phone: data.phone ?? null,
        street: data.street,
        number: data.number ?? null,
        complement: data.complement ?? null,
        district: data.district ?? null,
        city: data.city,
        state: data.state,
        postalCode: data.postalCode,
        country: data.country ?? "BR",
        isDefault: data.isDefault,
      },
    });

    if (!data.isDefault) {
      const countDefault = await tx.address.count({ where: { userId, isDefault: true } });
      if (countDefault === 0) {
        await tx.address.update({ where: { id: addr.id }, data: { isDefault: true } });
        addr.isDefault = true;
      }
    }

    return addr;
  });

  return NextResponse.json({ item: created }, { status: 201 });
}
