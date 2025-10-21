"use client";

import { useMemo, useState } from "react";

export type Address = {
  id: string;
  label: string | null;
  recipient: string | null;
  phone: string | null;
  street: string;
  number: string | null;
  complement: string | null;
  district: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
};

type Mode = "create" | "edit";

export default function AddressForm({
  mode,
  initial,
  initialIsDefault = false,
  onCancel,
  onSaved,
}: {
  mode: Mode;
  initial?: Address;
  initialIsDefault?: boolean;       // ex.: marcar padrão quando é o 1º endereço
  onCancel: () => void;
  onSaved: (a: Address) => void;   // chama tanto em create quanto em edit
}) {
  const editing = mode === "edit" ? initial ?? null : null;

  const [label, setLabel] = useState(editing?.label ?? "");
  const [recipient, setRecipient] = useState(editing?.recipient ?? "");
  const [phone, setPhone] = useState(editing?.phone ?? "");
  const [street, setStreet] = useState(editing?.street ?? "");
  const [number, setNumber] = useState(editing?.number ?? "");
  const [complement, setComplement] = useState(editing?.complement ?? "");
  const [district, setDistrict] = useState(editing?.district ?? "");
  const [city, setCity] = useState(editing?.city ?? "");
  const [state, setState] = useState(editing?.state ?? "");
  const [postalCode, setPostalCode] = useState(editing?.postalCode ?? "");
  const [isDefault, setIsDefault] = useState(editing?.isDefault ?? initialIsDefault);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function submit() {
    setErr(null);
    setLoading(true);
    try {
      const payload = {
        label: label || undefined,
        recipient: recipient || undefined,
        phone: phone || undefined,
        street,
        number: number || undefined,
        complement: complement || undefined,
        district: district || undefined,
        city,
        state,
        postalCode,
        country: "BR",
        isDefault,
      };

      if (editing) {
        const res = await fetch(`/api/account/address/${editing.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data?.error || "Falha ao atualizar endereço");
        onSaved(data.item as Address);
      } else {
        const res = await fetch("/api/account/address", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data?.error || "Falha ao criar endereço");
        onSaved(data.item as Address);
      }
    } catch (e: any) {
      setErr(e.message || "Erro");
    } finally {
      setLoading(false);
    }
  }

  const title = editing ? "Editar endereço" : "Novo endereço";

  return (
    <div className="border p-4 bg-neutral-50 rounded">
      <h3 className="text-sm font-medium mb-3">{title}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Text label="Rótulo (opcional)" value={label} onChange={setLabel} placeholder="Casa, Trabalho..." />
        <Text label="Destinatário (opcional)" value={recipient} onChange={setRecipient} />
        <Text label="Telefone (opcional)" value={phone} onChange={setPhone} />
        <div className="sm:col-span-2" />
        <Text required label="Rua" value={street} onChange={setStreet} className="sm:col-span-2" />
        <Text label="Número" value={number} onChange={setNumber} />
        <Text label="Complemento" value={complement} onChange={setComplement} />
        <Text label="Bairro" value={district} onChange={setDistrict} />
        <Text required label="Cidade" value={city} onChange={setCity} />
        <Text required label="Estado" value={state} onChange={setState} />
        <Text required label="CEP" value={postalCode} onChange={setPostalCode} />
        <div className="sm:col-span-2 flex items-start gap-2 mt-1">
          <input
            id="isDefault"
            type="checkbox"
            checked={isDefault}
            onChange={(e) => setIsDefault(e.target.checked)}
            className="mt-1"
          />
          <label htmlFor="isDefault" className="text-sm">Definir como endereço padrão</label>
        </div>
      </div>

      {err && <p className="text-sm text-red-600 mt-2">{err}</p>}

      <div className="mt-3 flex gap-2">
        <button
          onClick={submit}
          disabled={loading}
          className="px-3 py-2 bg-red-600 text-white hover:bg-red-800 disabled:opacity-60"
        >
          {loading ? "Salvando..." : "Salvar"}
        </button>
        <button
          onClick={onCancel}
          className="px-3 py-2 border hover:bg-neutral-50"
        >
          Cancelar
        </button>
      </div>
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
      <label htmlFor={id} className="block text-sm">
        {label}{required ? " *" : ""}
      </label>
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
