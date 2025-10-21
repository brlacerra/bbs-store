import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { notFound, redirect } from "next/navigation";
import Navbar from "@/app/components/Navbar/Navbar.server";
import Footer from "@/app/components/Footer/page";
import Link from "next/link";
type PageProps = { params: Promise<{ id: string }> };
export default async function OrderPage({ params }: PageProps) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");

  const { id: idParam } = await params;
  const id = Number(idParam);
  if (!Number.isFinite(id)) return notFound();

  
  const userId = (session?.user as any)?.id as string;
  const role = (session?.user as any)?.role as string | undefined;
  const isAdmin = role === "ADMIN";

  if (!userId) return notFound();
  
  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: true, address: true, payment: true, shipment: true },
  });

  if (!order || (!isAdmin && order.userId !== userId)) {
    return notFound();
  }

  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto p-6 space-y-4">
        <h1 className="text-2xl font-semibold">Pedido #{order.id}</h1>
        <div>Status: {order.status}</div>
        <div>Pagamento: {order.paymentMethod} ({order.payment?.status})</div>
        <div>Envio: {order.shippingMethod} — {order.shipment?.status}</div>

        <div className="rounded border p-4">
          <h2 className="font-medium mb-2">Itens</h2>
          <ul className="text-sm space-y-1">
            {order.items.map((it) => (
              <li key={it.id} className="flex justify-between">
                <span>
                  {it.name} {it.sizeText ? `— ${it.sizeText}` : ""} {it.finishName ? `— ${it.finishName}` : ""} × {it.qty}
                </span>
                <span>R$ {(Number(it.unitPrice) * it.qty).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <hr className="my-2" />
          <Row label="Subtotal" value={order.subtotal} />
          <Row label="Frete" value={order.shippingCost} />
          <Row label="Importação" value={order.importTax} />
          <Row label="ICMS" value={order.icms} />
          <Row label="Manuseio" value={order.handlingFee} />
          <Row label="Total" value={order.total} bold />
        </div>

        <div className="rounded border p-4">
          <h2 className="font-medium mb-2">Endereço de entrega</h2>
          <div className="text-sm">
            {order.address.recipient ?? "—"} — {order.address.street}, {order.address.number ?? "s/n"} — {order.address.city}/{order.address.state} — {order.address.postalCode}
          </div>
        </div>
        <Link className="flex justify-center bg-black text-white p-4 mb-5 hover:bg-neutral-800" href="/">Voltar ao Início</Link>
      </div>
      <Footer />
    </>
  );
}

function Row({ label, value, bold = false }: { label: string; value: any; bold?: boolean }) {
  return (
    <div className={`flex justify-between text-sm ${bold ? "font-medium" : ""}`}>
      <span>{label}</span>
      <span>R$ {Number(value).toFixed(2)}</span>
    </div>
  );
}
