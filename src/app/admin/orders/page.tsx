export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import type { Prisma } from "@prisma/client";
import { auth } from "@/auth";
import AdminOrdersTable from "@/app/components/admin/AdminOrdesTable";
import { ORDER_STATUSES } from "./constants";
import Navbar from "@/app/components/Navbar/Navbar.server";
import Footer from "@/app/components/Footer/page";
import { notFound } from "next/navigation";

const dec = (d: any) => (d?.toNumber ? d.toNumber() : Number(d));

type PageProps = {
    searchParams: Promise<{ q?: string; status?: string; page?: string; pageSize?: string }>;
};

export default async function AdminOrdersPage({ searchParams }: PageProps) {
    const session = await auth();
    const role = (session?.user as any)?.role;
    if (role !== "ADMIN") return notFound();

    const sp = await searchParams;
    const qRaw = (sp.q ?? "").trim();
    const statusRaw = (sp.status ?? "").trim().toUpperCase();
    const page = Math.max(1, Number(sp.page ?? 1) || 1);
    const pageSize = Math.min(100, Math.max(5, Number(sp.pageSize ?? 20) || 20));
    
    const where: Prisma.OrderWhereInput = {};

    if (qRaw) {
        const idNum = Number(qRaw);
        const or: Prisma.OrderWhereInput[] = [];
        if (Number.isInteger(idNum) && idNum > 0) {
            or.push({ id: idNum });
        }
        or.push(
            { user: { name: { contains: qRaw } } },
            { user: { email: { contains: qRaw } } },
        );

        where.OR = or;
    }
    if (statusRaw && ORDER_STATUSES.includes(statusRaw as any)) {
        where.status = statusRaw as any;
    }

    const [total, orders] = await Promise.all([
        prisma.order.count({ where }),
        prisma.order.findMany({
            where,
            include: {
                user: { select: { id: true, name: true, email: true } },
            },
            orderBy: { id: "desc" },
            skip: (page - 1) * pageSize,
            take: pageSize,
        }),
    ]);

    const rows = orders.map((o) => ({
        id: o.id,
        userName: o.user?.name ?? "—",
        userEmail: o.user?.email ?? "—",
        status: o.status,
        shipping: o.shipping,
        total: dec(o.total),
        createdAt: o.createdAt,
    }));

    const totalPages = Math.max(1, Math.ceil(total / pageSize));

    return (
        <>
            <Navbar />
            <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
                <h1 className="text-2xl md:text-3xl font-medium">Pedidos (Admin)</h1>

                <form className="flex flex-wrap gap-3 border p-3 bg-white" method="GET">
                    <input
                        type="text"
                        name="q"
                        placeholder="Buscar por ID, número, nome ou email"
                        defaultValue={qRaw}
                        className="border px-3 py-2 min-w-[240px]"
                    />
                    <select name="status" defaultValue={statusRaw} className="border px-3 py-2">
                        <option value="">Todos os status</option>
                        {ORDER_STATUSES.map((s) => (
                            <option key={s} value={s}>
                                {s}
                            </option>
                        ))}
                    </select>
                    <input type="hidden" name="page" value="1" />
                    <button className="px-4 py-2 bg-neutral-900 text-white hover:bg-neutral-800" type="submit">
                        Filtrar
                    </button>
                </form>

                <AdminOrdersTable rows={rows} total={total} page={page} totalPages={totalPages} />

                <div className="flex justify-between items-center">
                    <div className="text-sm text-neutral-600">Total: {total}</div>
                    <div className="flex gap-2">
                        <a
                            className={`px-3 py-1 border ${page <= 1 ? "pointer-events-none opacity-50" : ""}`}
                            href={`?${new URLSearchParams({ qRaw, statusRaw, page: String(page - 1), pageSize: String(pageSize) })}`}
                        >
                            ⟵ Anterior
                        </a>
                        <a
                            className={`px-3 py-1 border ${page >= totalPages ? "pointer-events-none opacity-50" : ""}`}
                            href={`?${new URLSearchParams({ qRaw, statusRaw, page: String(page + 1), pageSize: String(pageSize) })}`}
                        >
                            Próxima ⟶
                        </a>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}
