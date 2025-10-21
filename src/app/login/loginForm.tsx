"use client";

import { useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";

export default function LoginForm({ initialRedirect = "/" }: { initialRedirect?: string }) {
  const router = useRouter();
  const qs = useSearchParams();
  const redirectTo = qs.get("redirect") || initialRedirect || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    try {
      const res = await signIn("credentials", {
        email,
        password,
        redirect: false, 
      });

      if (!res || !res.ok) {
        setErr("Credenciais inválidas");
        return; 
      }

      try {
        await fetch("/api/cart/merge", { method: "POST", credentials: "include" });
      } catch { }

      router.replace(redirectTo);
      router.refresh();
    } catch (error: any) {
      setErr("Erro ao entrar");
    } finally {
    }
  }

return (
  <form onSubmit={onSubmit} className="space-y-4">
    <div className="grid gap-1">
      <label htmlFor="email" className="text-sm font-medium">E-mail</label>
      <input
        id="email"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(e) => setEmail(e.currentTarget.value)}
        className="h-10 px-3 border outline-none focus:ring-2 focus:ring-red-500"
        placeholder="voce@exemplo.com"
      />
    </div>

    <div className="grid gap-1">
      <label htmlFor="password" className="text-sm font-medium">Senha</label>
      <input
        id="password"
        type="password"
        autoComplete="current-password"
        required
        minLength={6}
        value={password}
        onChange={(e) => setPassword(e.currentTarget.value)}
        className="h-10 px-3 border outline-none focus:ring-2 focus:ring-red-500"
        placeholder="••••••••"
      />
    </div>

    {err && <p className="text-sm text-red-600">{err}</p>}

    <button
      type="submit"
      disabled={isPending}
      className="w-full h-10 bg-red-600 hover:bg-red-800 text-white font-medium disabled:opacity-60"
    >
      {isPending ? "Entrando..." : "Entrar"}
    </button>
    <div className="flex items-center justify-center gap-2 mt-3">
      <span className="text-sm text-neutral-600">Ainda não tem conta?</span>
      <Link
        href={`/register?redirect=${encodeURIComponent(redirectTo)}`}
        className="text-sm text-red-600 hover:underline"
      >
        Criar conta
      </Link>
    </div>
  </form>
);
}
