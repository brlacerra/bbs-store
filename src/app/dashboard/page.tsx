import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

import AddressesPanel from "./sections/AddressesPanel";
import OrdersPanel from "./sections/OrdersPanel";
import Navbar from "@/app/components/Navbar/Navbar.server";
import Footer from "@/app/components/Footer/page";

export const metadata = { title: "Dashboard — BBS Store" };

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await auth();
  const userFromSession = session?.user;

  if (!userFromSession) {
    redirect(`/login?redirect=${encodeURIComponent("/dashboard")}`);
  }

  const userId = (userFromSession as any).id as string;

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      email: true,
      name: true,
      phone: true,
      notifyOptIn: true,
      createdAt: true,
      role: true,
    },
  });

  if (!user) {
    redirect(`/login?redirect=${encodeURIComponent("/dashboard")}`);
  }

  return (
    <>
      <Navbar />
      <div className="max-w-5xl mx-auto p-6 space-y-6">
        <h1 className="text-2xl font-semibold">Minha conta</h1>

        <section className="border bg-white/95 shadow-sm">
          <div className="px-5 py-4 border-b flex items-center justify-between">
            <h2 className="text-lg font-medium">Informações do usuário</h2>
          </div>
          <div className="p-5 grid gap-3 sm:grid-cols-2">
            <InfoRow label="Nome" value={user.name ?? "—"} />
            <InfoRow label="E-mail" value={user.email} />
            <InfoRow label="Telefone" value={user.phone ?? "—"} />
            <InfoRow label="Notificações" value={user.notifyOptIn ? "Ativadas" : "Desativadas"} />
            <InfoRow
              label="Conta desde"
              value={new Date(user.createdAt).toLocaleDateString("pt-BR")}
            />
            <InfoRow label="Perfil" value={user.role} />
          </div>
        </section>

        <section className="border bg-white/95 shadow-sm">
          <div className="px-5 py-4 border-b flex items-center justify-between">
            <h2 className="text-lg font-medium">Endereços</h2>
          </div>
          <div className="p-5">
            <AddressesPanel />
          </div>
        </section>

        <section className="border bg-white/95 shadow-sm">
          <div className="px-5 py-4 border-b flex items-center justify-between">
            <h2 className="text-lg font-medium">Últimos pedidos</h2>
            <a href="/dashboard/orders" className="text-sm hover:text-red-600">
              Ver todos
            </a>
          </div>
          <div className="p-5">
            <OrdersPanel />
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="text-sm">
      <div className="text-neutral-500">{label}</div>
      <div className="font-medium">{value}</div>
    </div>
  );
}
