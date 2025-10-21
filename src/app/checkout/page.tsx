import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import CheckoutClient from "./CheckoutClient";
import Navbar from "../components/Navbar/Navbar.server";
import Footer from "../components/Footer/page";



export default async function CheckoutPage() {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return (
      <>
      <Navbar />
      <div className="p-6">
        <p>Você precisa estar autenticado.</p>
        <Link className="underline" href="/login">Ir para login</Link>
      </div>
      <Footer />
      </>
    );
  }

  const [addresses, cart] = await Promise.all([
    prisma.address.findMany({ where: { userId }, orderBy: [{ isDefault: "desc" }, { createdAt: "desc" }] }),
    prisma.cart.findFirst({ where: { userId }, include: { items: true } }),
  ]);

  return (
    <>
    <Navbar />
    <CheckoutClient
      addresses={addresses as any}
      hasItems={!!cart && cart.items.length > 0}
    />
    <Footer />
    </>
  );
}
