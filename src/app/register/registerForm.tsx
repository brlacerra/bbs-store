// src/app/register/registerForm.tsx
"use client";

import { useId, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import NextLink from "next/link";
import { signIn } from "next-auth/react";
import { Eye, EyeOff } from "lucide-react";

export default function RegisterForm() {
  const router = useRouter();
  const qs = useSearchParams();
  const redirectTo = qs.get("redirect") || "/";

  const errorId = useId();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [notify, setNotify] = useState(false);
  const [showPw1, setShowPw1] = useState(false);
  const [showPw2, setShowPw2] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);

    // validações rápidas no client
    if (pw !== pw2) {
      setErr("As senhas não coincidem.");
      return;
    }
    if (pw.length < 6) {
      setErr("A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    setLoading(true);
    try {
      // 1) cria a conta
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          name: name?.trim() || undefined,
          email: email.trim(),
          password: pw,
          phone: phone?.trim() || undefined,
          notifyOptIn: notify,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErr(data?.error || "Falha ao criar conta");
        return;
      }

      // 2) login automático
      const login = await signIn("credentials", {
        email: email.trim(),
        password: pw,
        redirect: false,
      });

      if (!login || !login.ok) {
        // conta criada, mas login falhou (raro)
        router.replace(`/login?redirect=${encodeURIComponent(redirectTo)}`);
        router.refresh();
        return;
      }

      // 3) (opcional) merge do carrinho anônimo → usuário autenticado
      try {
        await fetch("/api/cart/merge", { method: "POST", credentials: "include" });
      } catch {
        // silencioso — não bloqueia o fluxo
      }

      // 4) redireciona
      router.replace(redirectTo);
      router.refresh();
    } catch (e: any) {
      setErr(e?.message || "Erro inesperado ao registrar");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="space-y-1">
        <label htmlFor="name-input" className="block text-sm">Nome (opcional)</label>
        <input
          id="name-input"
          name="name"
          className="w-full border px-3 py-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Seu nome"
          autoComplete="name"
        />
      </div>

      <div className="space-y-1">
        <label htmlFor="email-input" className="block text-sm">Email</label>
        <input
          id="email-input"
          name="email"
          className="w-full border px-3 py-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          placeholder="seuemail@exemplo.com"
          aria-describedby={err ? errorId : undefined}
        />
      </div>

      {/* Telefone */}
      <div className="space-y-1">
        <label htmlFor="phone-input" className="block text-sm">Telefone (opcional)</label>
        <input
          id="phone-input"
          name="phone"
          className="w-full border px-3 py-2"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          type="tel"
          inputMode="tel"
          placeholder="+55 (34) 9 9999-9999"
          autoComplete="tel"
        />
      </div>

      {/* Senha */}
      <div className="space-y-1">
        <label htmlFor="pw1-input" className="block text-sm">Senha</label>
        <div className="flex items-stretch gap-2">
          <input
            id="pw1-input"
            name="password"
            className="w-full border px-3 py-2"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            type={showPw1 ? "text" : "password"}
            autoComplete="new-password"
            minLength={6}
            required
            placeholder="••••••••"
            aria-describedby={err ? errorId : undefined}
          />
          <button
            type="button"
            onClick={() => setShowPw1((s) => !s)}
            className="px-3 border text-sm"
            aria-label={showPw1 ? "Ocultar senha" : "Mostrar senha"}
            aria-pressed={showPw1}
          >
            {showPw1 ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Confirmar senha */}
      <div className="space-y-1">
        <label htmlFor="pw2-input" className="block text-sm">Confirmar senha</label>
        <div className="flex items-stretch gap-2">
          <input
            id="pw2-input"
            name="passwordConfirm"
            className="w-full border px-3 py-2"
            value={pw2}
            onChange={(e) => setPw2(e.target.value)}
            type={showPw2 ? "text" : "password"}
            autoComplete="new-password"
            minLength={6}
            required
            placeholder="••••••••"
            aria-describedby={err ? errorId : undefined}
          />
          <button
            type="button"
            onClick={() => setShowPw2((s) => !s)}
            className="px-3 border text-sm"
            aria-label={showPw2 ? "Ocultar confirmação" : "Mostrar confirmação"}
            aria-pressed={showPw2}
          >
            {showPw2 ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Opt-in notificações */}
      <div className="flex items-start gap-2">
        <input
          id="notify-input"
          name="notify"
          type="checkbox"
          className="mt-1"
          checked={notify}
          onChange={(e) => setNotify(e.target.checked)}
        />
        <label htmlFor="notify-input" className="text-sm">
          Deseja receber notificações e novidades por e-mail/telefone?
        </label>
      </div>

      {err && (
        <p id={errorId} className="text-red-600 text-sm" role="alert" aria-live="assertive">
          {err}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full px-3 py-2 bg-red-600 hover:bg-red-800 text-white transition disabled:opacity-60"
      >
        {loading ? "Criando conta..." : "Criar conta"}
      </button>

      <p className="text-center text-sm text-neutral-600">
        Já tem conta?{" "}
        <NextLink href={`/login?redirect=${encodeURIComponent(redirectTo)}`} className="text-red-600 hover:underline">
          Entrar
        </NextLink>
      </p>
    </form>
  );
}
