import { NextResponse } from "next/server";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

const RegisterSchema = z.object({
  name: z.string().min(2).max(120).optional(),
  email: z.string().email(),
  password: z.string().min(6).max(72),
  phone: z.string().optional(),
  notifyOptIn: z.boolean().optional(),
});

export async function POST(req: Request) {
  try {
    const { name, email, password, phone, notifyOptIn } = RegisterSchema.parse(await req.json());

    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) return NextResponse.json({ error: "E-mail já cadastrado" }, { status: 409 });

    const passwordHash = await bcrypt.hash(password, 10);

    await prisma.user.create({
      data: {
        name: name ?? null,
        email,
        passwordHash,
        phone: phone ?? null,
        notifyOptIn: Boolean(notifyOptIn),
        isActive: true,
        role: "USER",
      },
    });

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    if (err?.name === "ZodError") {
      return NextResponse.json({ error: "Dados inválidos", details: err.errors }, { status: 400 });
    }
    console.error("[REGISTER_ERROR]", err);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
