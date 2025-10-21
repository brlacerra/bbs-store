"use client";

import { useEffect, useMemo, useState } from "react";
import AddressForm, { type Address } from "@/app/components/address/AddressForm";


type Mode = { type: "idle" } | { type: "create" } | { type: "edit"; addr: Address };

export default function AddressesPanel() {
  const [loading, setLoading] = useState(true);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [err, setErr] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>({ type: "idle" });

  async function reload() {
    setLoading(true);
    setErr(null);
    try {
      const res = await fetch("/api/account/address", { credentials: "include", cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Falha ao carregar endereços");
      setAddresses(data.items ?? []);
    } catch (e: any) {
      setErr(e.message || "Erro ao carregar endereços");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { reload(); }, []);

  function onCancel() { setMode({ type: "idle" }); }
  function onCreated(addr: Address) {
    setMode({ type: "idle" });
    setAddresses((prev) => [addr, ...prev.filter(a => a.id !== addr.id)]);
    reload();
  }
  function onUpdated(addr: Address) {
    setMode({ type: "idle" });
    setAddresses((prev) => prev.map((a) => (a.id === addr.id ? addr : a)));
    reload();
  }

  async function setDefault(id: string) {
    await fetch(`/api/account/address/${id}/default`, { method: "POST", credentials: "include" });
    reload();
  }

  async function remove(id: string) {
    if (!confirm("Remover este endereço?")) return;
    const res = await fetch(`/api/account/address/${id}`, { method: "DELETE", credentials: "include" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      alert(data?.error || "Falha ao remover endereço");
      return;
    }
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  }

  if (loading) return <p className="text-sm text-neutral-500">Carregando...</p>;
  if (err) return <p className="text-sm text-red-600">{err}</p>;

  return (
    <div className="space-y-4">
      {mode.type === "idle" && (
        <div className="flex justify-end">
          <button
            onClick={() => setMode({ type: "create" })}
            className="px-3 py-2 border text-sm hover:bg-neutral-50 hover:text-red-600"
          >
            Adicionar endereço
          </button>
        </div>
      )}

      {mode.type !== "idle" && (
        <AddressForm
          mode={mode.type === "edit" ? "edit" : "create"}
          initial={mode.type === "edit" ? mode.addr : undefined}
          initialIsDefault={addresses.length === 0}
          onCancel={onCancel}
          onSaved={(addr) => {
            if (mode.type === "edit") onUpdated(addr);
            else onCreated(addr);
          }}
        />
      )}


      {!addresses.length ? (
        <div className="text-sm text-neutral-600">
          Nenhum endereço cadastrado ainda.
        </div>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2">
          {addresses.map((a) => (
            <li key={a.id} className="border p-3 space-y-2">
              <div className="flex items-center justify-between">
                <div className="text-sm font-medium">{a.label || "Endereço"}</div>
                {a.isDefault && (
                  <span className="text-[10px] px-2 py-0.5 bg-neutral-100 border">Padrão</span>
                )}
              </div>
              <div className="text-sm text-neutral-700">
                {a.recipient && <div>{a.recipient}</div>}
                <div>
                  {a.street}{a.number ? `, ${a.number}` : ""}{a.complement ? ` — ${a.complement}` : ""}
                </div>
                {a.district && <div>{a.district}</div>}
                <div>{a.city}/{a.state} — {a.postalCode}</div>
                {a.phone && <div>Tel: {a.phone}</div>}
              </div>
              <div className="flex gap-2">
                {!a.isDefault && (
                  <button
                    onClick={() => setDefault(a.id)}
                    className="px-2 py-1 border text-xs hover:bg-neutral-50"
                  >
                    Definir como padrão
                  </button>
                )}
                <button
                  onClick={() => setMode({ type: "edit", addr: a })}
                  className="px-2 py-1 border text-xs hover:bg-neutral-50"
                >
                  Editar
                </button>
                <button
                  onClick={() => remove(a.id)}
                  className="px-2 py-1 border text-xs hover:bg-neutral-50"
                >
                  Excluir
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


function Text({
  label, value, onChange, placeholder, required, className,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  className?: string;
}) {
  const id = useMemo(() => `in-${Math.random().toString(36).slice(2)}`, []);
  return (
    <div className={`space-y-1 ${className ?? ""}`}>
      <label htmlFor={id} className="block text-sm">{label}{required ? " *" : ""}</label>
      <input
        id={id}
        className="w-full border px-3 py-2 bg-white text-black outline-none focus:ring-2 focus:ring-black/10"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
      />
    </div>
  );
}
