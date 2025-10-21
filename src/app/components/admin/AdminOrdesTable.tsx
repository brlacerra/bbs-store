"use client";

import { useTransition, useState } from "react";
import Link from "next/link";
import { ORDER_STATUSES } from "@/app/admin/orders/constants";
import { updateOrderStatus } from "@/app/admin/orders/actions";

type Row = {
  id: number;
  userName: string;
  userEmail: string;
  status: string;
  shipping: number;
  total: number;
  createdAt: string | Date;
};


export default function AdminOrdersTable({
  rows,
  total,
  page,
  totalPages,
}: {
  rows: Row[];
  total: number;
  page: number;
  totalPages: number;
}) {
  const [isPending, start] = useTransition();
  const [localStatus, setLocalStatus] = useState<Record<number, string>>(
    Object.fromEntries(rows.map((r) => [r.id, r.status]))
  );

  const fmt = (n: number) => `R$ ${n.toFixed(2)}`;

  const onChangeStatus = (id: number, status: string) => {
    setLocalStatus((s) => ({ ...s, [id]: status }));
    start(async () => {
      const res = await updateOrderStatus(id, status as any);
      if (!res.ok) {
        const original = rows.find((r) => r.id === id)?.status ?? "PENDING";
        setLocalStatus((s) => ({ ...s, [id]: original }));
        alert(res.error ?? "Falha ao atualizar status");
      }
    });
  };

  return (
    <div className="border overflow-x-auto bg-white">
      <table className="w-full text-sm">
        <thead className="text-left border-b bg-neutral-50">
          <tr>
            <th className="p-3">ID</th>
            <th className="p-3">Cliente</th>
            <th className="p-3 text-right">Total</th>
            <th className="p-3">Status</th>
            <th className="p-3">Criado</th>
            <th className="p-3"></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="border-b last:border-0">
              <td className="p-3">{r.id}</td>
              <td className="p-3">
                <div className="font-medium">{r.userName}</div>
                <div className="text-xs text-neutral-600">{r.userEmail}</div>
              </td>
              <td className="p-3 text-right font-medium">{fmt(r.total)}</td>
              <td className="p-3">
                <select
                  className="border px-2 py-1"
                  value={localStatus[r.id] ?? r.status}
                  onChange={(e) => onChangeStatus(r.id, e.target.value)}
                  disabled={isPending}
                >
                  {ORDER_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </td>
              <td className="p-3 text-xs">{new Date(r.createdAt).toLocaleString()}</td>
              <td className="p-3">
                <Link href={`/orders/${r.id}`} className="text-blue-600 hover:underline">
                  Ver pedido
                </Link>
              </td>
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td className="p-6 text-center text-neutral-600" colSpan={10}>
                Nenhum pedido encontrado.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
