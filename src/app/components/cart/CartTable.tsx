"use client";

import Link from "next/link";
import { useTransition, useState, useEffect } from "react";
import Image from "next/image";

type Row = {
  id: number;
  wheelId: number;
  name: string;
  slug: string;
  finishName: string;
  sizeLabel: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  thumb: string | null;
};

export default function CartTable({
  rows,
  onInc,
  onDec,
  onSetQty,
  onRemove,
  onClear,
}: {
  rows: Row[];
  onInc: (id: number) => Promise<{ ok: boolean }>;
  onDec: (id: number) => Promise<{ ok: boolean }>;
  onSetQty: (id: number, qty: number) => Promise<{ ok: boolean }>;
  onRemove: (id: number) => Promise<{ ok: boolean }>;
  onClear: () => Promise<{ ok: boolean }>;
}) {
  const [isPending, start] = useTransition();
  const [localQty, setLocalQty] = useState<Record<number, string>>(
    Object.fromEntries(rows.map(r => [r.id, String(r.quantity)]))
  );

  const setQty = (id: number, val: string) => {
    if (!/^\d*$/.test(val)) return;
    setLocalQty((s) => ({ ...s, [id]: val }));
  };

  const commitQty = (id: number) => {
    const n = Math.max(0, Number(localQty[id] || 0) || 0);
    start(() => onSetQty(id, n));
  };

  return (
    <div className="border overflow-x-auto bg-white">
      <table className="w-full text-sm">
        <thead className="text-left border-b bg-neutral-50">
          <tr>
            <th className="p-3">Foto</th>
            <th className="p-3">Produto</th>
            <th className="p-3">Acabamento</th>
            <th className="p-3">Tamanho</th>
            <th className="p-3 text-right">Preço un.</th>
            <th className="p-3 text-center">Qtd</th>
            <th className="p-3 text-right">Total</th>
            <th className="p-3"></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-b last:border-0">
              <td className="p-3">
                {r.thumb ? (
                  <Image
                    src={r.thumb}
                    alt={r.name}
                    width={64}
                    height={64}
                    className="object-contain"
                  />
                ) : (
                  <div className="w-16 h-16 bg-neutral-100 border" />
                )}
              </td>
              <td className="p-3">
                <Link href={`/products/${r.slug}`} className="hover:underline font-medium">
                  {r.name}
                </Link>
              </td>
              <td className="p-3">{r.finishName}</td>
              <td className="p-3">{r.sizeLabel}</td>
              <td className="p-3 text-right">R$ {r.unitPrice.toFixed(2)}</td>
              <td className="p-3">
                <div className="flex items-center justify-center gap-2">
                  <button
                    className="h-8 w-8 border"
                    onClick={() => {
                      setLocalQty(s => ({ ...s, [r.id]: String((Number(s[r.id] ?? r.quantity) || r.quantity) - 1) }));
                      start(() => onDec(r.id));
                    }}
                    disabled={isPending}
                    aria-label="Diminuir"
                  >
                    −
                  </button>
                  <input
                    className="w-12 text-center border h-8"
                    value={localQty[r.id] ?? String(r.quantity)}
                    onChange={(e) => setQty(r.id, e.target.value)}
                    onBlur={() => commitQty(r.id)}
                    onKeyDown={(e) => { if (e.key === "Enter") commitQty(r.id); }}
                    inputMode="numeric"
                  />
                  <button
                    className="h-8 w-8 border"
                    onClick={() => {
                      setLocalQty(s => ({ ...s, [r.id]: String((Number(s[r.id] ?? r.quantity) || r.quantity) + 1) }));
                      start(() => onInc(r.id));
                    }}
                    disabled={isPending}
                    aria-label="Aumentar"
                  >
                    +
                  </button>
                </div>
              </td>
              <td className="p-3 text-right font-medium">R$ {r.lineTotal.toFixed(2)}</td>
              <td className="p-3 text-right">
                <button
                  className="text-red-600 hover:underline"
                  onClick={() => start(() => onRemove(r.id))}
                  disabled={isPending}
                >
                  Remover
                </button>
              </td>
            </tr>
          ))}

          <tr>
            <td colSpan={7} className="p-3">
              <div className="flex justify-between items-center">
                <Link href="/products" className="text-neutral-700 hover:underline">
                  ⟵ Continuar comprando
                </Link>
                <button
                  className="text-neutral-600 hover:underline"
                  onClick={() => start(() => onClear())}
                  disabled={isPending}
                >
                  Limpar carrinho
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
