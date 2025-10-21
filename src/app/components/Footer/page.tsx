"use client";

import Image from "next/image";
import Link from "next/link";
import { Instagram, Youtube, Facebook, Twitter } from "lucide-react";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 bg-white text-neutral-700 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300">

      <div className="mx-auto max-w-7xl px-6 pt-10 pb-10">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-3">
          <nav aria-label="Shop" className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Shop
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products?line=performance" className="hover:text-red-600">Design Lines</Link></li>
              <li><Link href="/gallery" className="hover:text-red-600">Galeria</Link></li>
            </ul>
          </nav>

          <nav aria-label="Conta" className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Conta
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/login" className="hover:text-red-600">Entrar</Link></li>
              <li><Link href="/register" className="hover:text-red-600">Criar conta</Link></li>
              <li><Link href="/cart" className="hover:text-red-600">Carrinho</Link></li>
            </ul>
          </nav>

          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              REDES SOCIAIS
            </h3>
            <div className="flex gap-4">
              <Link aria-label="Instagram" href="#" className="rounded-full p-2 transition hover:bg-neutral-200 dark:hover:bg-neutral-800">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link aria-label="YouTube" href="#" className="rounded-full p-2 transition hover:bg-neutral-200 dark:hover:bg-neutral-800">
                <Youtube className="h-5 w-5" />
              </Link>
              <Link aria-label="Facebook" href="#" className="rounded-full p-2 transition hover:bg-neutral-200 dark:hover:bg-neutral-800">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link aria-label="X (Twitter)" href="#" className="rounded-full p-2 transition hover:bg-neutral-200 dark:hover:bg-neutral-800">
                <Twitter className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM: legal */}
      <div className="border-t border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs sm:flex-row">
          <p>© {year} BBS-Store. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/legal/terms" className="hover:underline">Terms</Link>
            <span className="text-neutral-400">•</span>
            <Link href="/legal/privacy" className="hover:underline">Privacy</Link>
            <span className="text-neutral-400">•</span>
            <Link href="/legal/cookies" className="hover:underline">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
