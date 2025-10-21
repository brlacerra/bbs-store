"use client";

import { useEffect, useState } from "react";

type Order = {
  id: string;
  number: string; 
  createdAt: string;
  status: "PENDING" | "CONFIRMED" | "SHIPPED" | "DELIVERED" | "CANCELED";
  totalCents: number;
  currency: string;
};

export default function OrdersPanel() {
  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<Order[]>([]);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/account/orders", {
          credentials: "include",
          cache: "no-store",
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || "Falha ao carregar pedidos");
        if (active) setOrders(data.items ?? []);
      } catch (e: any) {
        if (active) setErr(e.message || "Erro ao carregar pedidos");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  if (loading) return <p className="text-sm text-neutral-500">Carregando...</p>;
  if (err) return <p className="text-sm text-red-600">{err}</p>;
  if (!orders.length)
    return <p className="text-sm text-neutral-600">Você ainda não possui pedidos.</p>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="text-left text-neutral-500">
          <tr>
            <th className="py-2 pr-4">Pedido</th>
            <th className="py-2 pr-4">Data</th>
            <th className="py-2 pr-4">Status</th>
            <th className="py-2 pr-4">Total</th>
            <th className="py-2 pr-4"></th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="border-t">
              <td className="py-3 pr-4 font-medium">{o.number}</td>
              <td className="py-3 pr-4">
                {new Date(o.createdAt).toLocaleDateString("pt-BR")}
              </td>
              <td className="py-3 pr-4">{statusLabel(o.status)}</td>
              <td className="py-3 pr-4">
                {fmtMoney(o.totalCents / 100, o.currency)}
              </td>
              <td className="py-3 pr-4">
                <a href={`/orders/${o.id}`} className="text-red-600 hover:underline">
                  Detalhes
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function statusLabel(s: Order["status"]) {
  switch (s) {
    case "PENDING":
      return "Pendente";
    case "CONFIRMED":
      return "Confirmado";
    case "SHIPPED":
      return "Enviado";
    case "DELIVERED":
      return "Entregue";
    case "CANCELED":
      return "Cancelado";
  }
}

function fmtMoney(v: number, currency: string) {
  try {
    return new Intl.NumberFormat("pt-BR", { style: "currency", currency }).format(v);
  } catch {
    return v.toFixed(2);
  }
}
