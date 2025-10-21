"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { Menu, X, ShoppingCart, User as UserIcon, Globe, ChevronDown, Car } from "lucide-react";

type User = { id: string; email: string; name: string | null; role: "USER" | "ADMIN" };

function firstNameFrom(fullName: string | null | undefined, email: string) {
  if (fullName && fullName.trim().length) return fullName.trim().split(/\s+/)[0]!;
  return email.split("@")[0];
}

export default function NavbarClient({ initialUser }: { initialUser: User | null }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authUser, setAuthUser] = useState<User | null>(initialUser);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const userMenuRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  const { data: session } = useSession();
  const derivedRole =
    (session?.user as any)?.role ??
    authUser?.role ??
    initialUser?.role ??
    null;

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  useEffect(() => {
    if (session?.user) {
      setAuthUser({
        id: (session.user as any).id as string,
        email: session.user.email!,
        name: session.user.name ?? null,
        role: (session.user as any).role as "USER" | "ADMIN",
      });
    } else {
      setAuthUser(null);
    }
  }, [session]);

  const menu = {
    utility: [
      { label: "PRODUTOS", href: "/products" },
      { label: "GALERIA", href: "/gallery" },
    ],
  } as const;

  async function handleLogout() {
    await signOut({ redirect: false });
    setAuthUser(null);
    setUserMenuOpen(false);
    router.replace("/");
    router.refresh();
  }

  const helloName = authUser ? firstNameFrom(authUser.name, authUser.email) : null;
  const loginHref = `/login?redirect=${encodeURIComponent(pathname || "/")}`;

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b">
      <div className="hidden md:block border-b bg-black text-xs text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2">
              <Car className="h-3.5 w-3.5" />
              Compatível com centenas de veículos
            </span>
            <span className="hidden lg:inline">|</span>
            <Link href="/dealers" className="hidden lg:inline hover:text-red-500 transition">
              Encontre um revendedor
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <button className="inline-flex items-center gap-1 hover:text-red-500" aria-label="Selecionar idioma">
              <Globe className="h-4 w-4" /> <span className="hidden sm:inline">PT-BR</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden inline-flex items-center justify-center p-2 text-neutral-800"
              aria-label="Abrir menu"
            >
              <Menu className="h-6 w-6" />
            </button>
            <Link href="/" className="inline-flex items-center gap-2 h-16">
              <Image src="/BBS/bbslogo.png" alt="BBS-Store Logo" width={120} height={40} priority />
            </Link>
          </div>

          <nav className="hidden md:flex items-stretch gap-2">
            {menu.utility.map((it) => (
              <Link
                key={it.label}
                href={it.href}
                className="group relative inline-flex items-center px-3 text-md font-medium uppercase tracking-wide text-neutral-800
                  after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[3px] after:w-full
                  after:bg-red-600 after:origin-left after:scale-x-0 after:transition-transform after:duration-300
                  hover:after:scale-x-100"
              >
                <span>{it.label}</span>
              </Link>
            ))}
          </nav>

          <div className={`flex items-center gap-2 `}>
            {!authUser ? (
              <Link
                href={loginHref}
                className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 bg-red-600 hover:bg-red-800 text-white"
                aria-label="Ir para login"
              >
                LOGIN
              </Link>
            ) : (
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setUserMenuOpen((s) => !s)}
                  className="inline-flex items-center gap-2 px-2.5 py-1.5 border hover:bg-neutral-50"
                  aria-haspopup="menu"
                  aria-expanded={userMenuOpen}
                  aria-label="Abrir menu do usuário"
                >
                  <UserIcon className="h-4 w-4" />
                  <span className="hidden sm:inline">Olá, {helloName}</span>
                  <ChevronDown className={`h-4 w-4 transition-transform ${userMenuOpen ? "rotate-180" : ""}`} />
                </button>

                {userMenuOpen && (
                  <div role="menu" className="absolute right-0 mt-2 w-48 border bg-white shadow-xl overflow-hidden z-50">
                    <Link
                      href="/dashboard"
                      role="menuitem"
                      className="block px-4 py-2 text-sm hover:bg-neutral-50"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      Dashboard
                    </Link>
                    {derivedRole === "ADMIN" && (
                      <Link
                        href="/admin/orders"
                        onClick={() => setMobileOpen(false)}
                        className="block px-4 py-3 text-sm hover:bg-neutral-50"
                      >
                        Gerenciar Pedidos
                      </Link>
                    )}
                    <button
                      role="menuitem"
                      onClick={handleLogout}
                      className="w-full text-left block px-4 py-2 text-sm hover:bg-neutral-50 cursor-pointer"
                    >
                      Sair
                    </button>

                  </div>
                )}
              </div>
            )}

            <Link
              href="/cart"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-red-600 hover:bg-red-800 text-white"
              aria-label="Carrinho"
            >
              <ShoppingCart className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>

      <div className={`fixed inset-0 z-50 md:hidden ${mobileOpen ? "" : "pointer-events-none"}`}>
        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-black/70 transition-opacity ${mobileOpen ? "opacity-100" : "opacity-0"}`}
          aria-hidden="true"
        />
        <aside
          className={`absolute left-0 top-0 h-full w-[85%] max-w-sm bg-white shadow-xl transition-transform ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
          aria-label="Menu lateral"
        >
          <div className="flex items-center justify-between px-4 h-16 border-b">
            <Link href="/" className="inline-flex items-center gap-2" aria-label="Ir para a página inicial">
              <Image src="/BBS/bbslogo.png" alt="BBS-Store Logo" width={120} height={40} priority />
            </Link>
            <button onClick={() => setMobileOpen(false)} className="p-2" aria-label="Fechar menu">
              <X className="h-6 w-6 text-neutral-800" />
            </button>
          </div>

          <div className="p-3 bg-gray-200 h-[100vh]">
            <div className="mb-3">
              {!authUser ? (
                <Link
                  href={loginHref}
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 bg-red-600 text-white hover:bg-red-800"
                >
                  Entrar
                </Link>
              ) : (
                <div className="border overflow-hidden">
                  <div className="px-4 py-3 flex items-center justify-between">
                    <div className="text-sm">
                      <div className="font-medium">Olá, {helloName}</div>
                      <div className="text-neutral-500">{authUser.email}</div>
                    </div>
                    <UserIcon className="h-5 w-5 text-neutral-700" />
                  </div>
                  <div className="border-t">
                    <Link
                      href="/dashboard"
                      onClick={() => setMobileOpen(false)}
                      className="block px-4 py-3 text-sm hover:bg-neutral-50"
                    >
                      Dashboard
                    </Link>
                    {derivedRole === "ADMIN" && (
                      <Link
                        href="/admin/orders/"
                        onClick={() => setMobileOpen(false)}
                        className="block px-4 py-3 text-sm hover:bg-neutral-50"
                      >
                        Gerenciar Pedidos
                      </Link>
                    )}
                    <button
                      onClick={async () => {
                        await handleLogout();
                        setMobileOpen(false);
                      }}
                      className="w-full text-left block px-4 py-3 text-sm hover:bg-neutral-50"
                    >
                      Sair
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-2 border-t pt-2">
              <ul className="space-y-1">
                {menu.utility.map((it) => (
                  <li key={it.label}>
                    <Link
                      onClick={() => setMobileOpen(false)}
                      href={it.href}
                      className="group relative flex items-center px-3 py-2 uppercase tracking-wide text-sm text-neutral-800 hover:bg-neutral-50
                        after:content-[''] after:absolute after:left-3 after:-bottom-0.5 after:h-[2px] after:w-[calc(100%-1.5rem)]
                        after:bg-red-600 after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100"
                    >
                      <span>{it.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </aside>
      </div>
    </header>
  );
}
