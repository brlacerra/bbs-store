export const dynamic = "force-dynamic";

import Link from "next/link";
import { prisma } from "@/lib/prisma";
import CartTable from "@/app/components/cart/CartTable";
import { incrementItem, decrementItem, setItemQty, removeItem, clearCart } from "./actions";
import Navbar from "../components/Navbar/Navbar.server";
import Footer from "../components/Footer/page";
import { auth } from "@/auth";
import CartSummary from "./CartSumary";

const dec = (d: any) => (d?.toNumber ? d.toNumber() : Number(d));

export default async function CartPage() {
  const session = await auth();
  const userId = (session?.user as any)?.id as string | undefined;

  const where = userId ? { userId } : { id: -1 };
  const cart = await prisma.cart.findFirst({
    where,
    include: {
      items: {
        include: {
          wheel: { include: { images: true } },
          finish: true,
          size: true,
        },
        orderBy: { id: "asc" },
      },
    },
  });

  const rows =
    cart?.items.map((it) => {
      const base = dec(it.wheel.basePrice);
      const fAdj = it.finish?.priceAdj ? dec(it.finish.priceAdj) : 0;
      const sAdj = it.size?.priceAdj ? dec(it.size.priceAdj) : 0;
      const unitPrice = base + fAdj + sAdj;
      const lineTotal = unitPrice * it.quantity;

      const sizeLabel = it.size
        ? `${it.size.diameterIn}${it.size.widthIn ? `x${dec(it.size.widthIn)}` : ""}`
        : "—";

      const imgsByFinish = it.wheel.images.filter((img) =>
        it.finishId ? img.finishId === it.finishId : true
      );

      const thumb =
        imgsByFinish.find((i) => i.angle === "FRONT")?.url ??
        it.wheel.images.find((i) => i.angle === "FRONT")?.url ??
        imgsByFinish.find((i) => i.isPrimary)?.url ??
        it.wheel.images[0]?.url ??
        null;

      const norm = (u?: string | null) =>
        !u ? null : u.startsWith("http") || u.startsWith("/") ? u : `/${u}`;

      return {
        id: it.id,
        wheelId: it.wheelId,
        name: it.wheel.name,
        slug: it.wheel.slug,
        finishName: it.finish?.name ?? "—",
        sizeLabel,
        quantity: it.quantity,
        unitPrice,
        lineTotal,
        thumb: norm(thumb),
      };
    }) ?? [];


  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-8  min-h-[60vh]">
        <h1 className="text-2xl md:text-3xl font-medium mb-6">Carrinho</h1>

        {!rows.length ? (
          <div className="border p-8 bg-white flex flex-col items-center text-center">
            <p className="text-neutral-600 mb-4">
              {userId
                ? "Seu carrinho está vazio."
                : "Faça login para ver seu carrinho."}
            </p>
            <div className="flex gap-3">
              {!userId && (
                <a
                  href={`/api/auth/signin?callbackUrl=${encodeURIComponent("/cart")}`}
                  className="px-5 py-2 rounded-md border hover:bg-neutral-50"
                >
                  Fazer login
                </a>
              )}
              <Link
                href="/products"
                className="px-5 py-2 rounded-md bg-neutral-900 text-white hover:bg-neutral-800"
              >
                Continuar comprando
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-[1fr,320px] gap-8">
            <CartTable
              rows={rows}
              onInc={incrementItem}
              onDec={decrementItem}
              onSetQty={setItemQty}
              onRemove={removeItem}
              onClear={clearCart}
            />

            <aside className="border p-4 h-fit bg-white">
              <h2 className="text-lg font-medium mb-4">Resumo</h2>
              <CartSummary items={cart?.items ?? []} />
              <Link
                href="/checkout"
                className="mt-4 w-full px-5 py-2 bg-neutral-900 text-white hover:bg-neutral-800 disabled:opacity-60"
                aria-disabled={!rows.length}
              >
                Finalizar compra
              </Link>
            </aside>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
