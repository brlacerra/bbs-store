import { NextResponse } from "next/server";
import { signOut } from "@/auth";
import { cookies } from "next/headers";

export async function POST() {
  try {
    await signOut({ redirect: false });
    const jar = await cookies();
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[LOGOUT_ERROR]", err);
    return NextResponse.json({ error: "Erro ao sair" }, { status: 500 });
  }
}
