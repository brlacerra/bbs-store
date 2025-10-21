import { NextResponse } from "next/server";
import { z } from "zod";
import { signIn } from "@/auth";
import { cookies } from "next/headers";
import { mergeCartOnLogin } from "@/server/cart/merge-on-login";

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(req: Request) {
  try {
    const { email, password } = LoginSchema.parse(await req.json());

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (!res || !("ok" in res) || !res.ok) {
      return NextResponse.json({ error: "Credenciais inválidas" });
    }

    const jar = await cookies();
    const sessionId = jar.get("sessionId")?.value || null;
    if (sessionId) {
      await mergeCartOnLogin({ userId: undefined as any, sessionId });
      jar.delete("sessionId");
    }

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    if (err?.name === "ZodError") {
      return NextResponse.json({ error: "Dados inválidos", details: err.errors }, { status: 400 });
    }
    console.error("[LOGIN_ERROR]", err);
    return NextResponse.json({ error: "Erro interno" }, { status: 500 });
  }
}
