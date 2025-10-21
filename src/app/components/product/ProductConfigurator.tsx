"use client";

import Image from "next/image";
import { useEffect, useMemo, useState, useTransition } from "react";

type Finish = { id: number; name: string; hex: string; isDefault: boolean; priceAdj: number };
type Size   = { id: number; diameterIn: number; widthIn: number | null; isDefault: boolean; priceAdj: number };

type Props = {
  wheelId: number;
  name: string;
  category: string;
  manufacturing: string;
  description: string;
  basePrice: number;
  finishes: Finish[];
  sizes: Size[];
  diagonalByFinish: Record<string, string>; 
  frontByFinish: Record<string, string>;   
  fallbackDiagonal: string | null;          
  fallbackFront: string | null;            
  addToCartAction: (p: { wheelId: number; finishId?: number; sizeId?: number; qty?: number }) => Promise<{ ok: boolean }>;
};

export default function ProductConfigurator({
  wheelId, name, category, manufacturing, description,
  basePrice, finishes, sizes,
  diagonalByFinish, frontByFinish, fallbackDiagonal, fallbackFront,
  addToCartAction
}: Props) {
  const defaultFinishId = useMemo(
    () => (finishes.find(f => f.isDefault)?.id ?? finishes[0]?.id),
    [finishes]
  );
  const defaultSizeId = useMemo(
    () => (sizes.find(s => s.isDefault)?.id ?? sizes[0]?.id),
    [sizes]
  );

  const [finishId, setFinishId] = useState<number | undefined>(defaultFinishId);
  const [sizeId, setSizeId]     = useState<number | undefined>(defaultSizeId);
  const [qty, setQty]           = useState(1);

  const srcDiagonal =
    (finishId && diagonalByFinish[String(finishId)]) || fallbackDiagonal || null;
  const srcFront =
    (finishId && frontByFinish[String(finishId)])    || fallbackFront    || null;

  const [diagLoaded, setDiagLoaded] = useState(false);
  const [frontLoaded, setFrontLoaded] = useState(false);
  useEffect(() => { setDiagLoaded(false); }, [srcDiagonal]);
  useEffect(() => { setFrontLoaded(false); }, [srcFront]);

  useEffect(() => {
    if (srcDiagonal) { const img = new window.Image(); img.src = srcDiagonal; }
    if (srcFront)    { const img = new window.Image(); img.src = srcFront; }
  }, [srcDiagonal, srcFront]);

  const activeFinish = finishes.find(f => f.id === finishId);
  const activeSize   = sizes.find(s => s.id === sizeId);

  const unitPrice =
    basePrice +
    (activeFinish?.priceAdj ?? 0) +
    (activeSize?.priceAdj ?? 0);

  const total = unitPrice * qty;

  const [isPending, startTransition] = useTransition();
  const [msg, setMsg] = useState("");

  const addToCart = () => {
    startTransition(async () => {
      const res = await addToCartAction({ wheelId, finishId, sizeId, qty: qty || 1 });
      setMsg(res.ok ? "Adicionado ao carrinho!" : "Falha ao adicionar.");
      if (!res.ok && (res as any).reason === "unauthenticated") {
        window.location.href = `/api/auth/signin?callbackUrl=${encodeURIComponent(window.location.pathname)}`;
        return;
      }
      setTimeout(() => setMsg(""), 1800);
    });
  };

  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="relative border aspect-square overflow-hidden flex justify-center">
          {srcDiagonal ? (
            <Image
              key={srcDiagonal}
              src={srcDiagonal}
              alt={`${name} (diagonal)`}
              width={900}
              height={900}
              className={`object-contain transition-opacity duration-300 ease-in-out ${diagLoaded ? "opacity-100" : "opacity-0"}`}
              onLoad={() => setDiagLoaded(true)}
              priority
            />
          ) : (
            <div className="h-full w-full grid place-items-center text-neutral-400">Sem imagem</div>
          )}
        </div>
        
      </div>

      <div className="flex flex-col gap-6">
        <div className="relative border bg-neutral-50 aspect-[16/9] overflow-hidden flex">
          {srcFront ? (
            <Image
              key={srcFront}
              src={srcFront}
              alt={`${name} (frente)`}
              width={1280}
              height={720}
              className={`object-cover transition-opacity duration-300 ease-in-out ${frontLoaded ? "opacity-100" : "opacity-0"} scale-[1]`}
              onLoad={() => setFrontLoaded(true)}
            />
          ) : (
            <div className="h-full w-full grid place-items-center text-neutral-400">Sem imagem</div>
          )}
        </div>
        <header>
          <h1 className="text-3xl font-medium">{name}</h1>
          <p className="mt-2 text-sm text-neutral-600">
            Categoria: {category} · Tecnologia: {manufacturing}
          </p>
        </header>

        {!!description && <p className="text-neutral-700 leading-relaxed">{description}</p>}

        {finishes.length > 0 && (
          <div>
            <div className="text-sm font-medium mb-2">Acabamento</div>
            <div className="flex flex-wrap gap-2">
              {finishes.map(f => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFinishId(f.id)}
                  className={`h-9 px-3 border flex items-center gap-2 transition ${
                    finishId === f.id ? "border-neutral-900" : "border-neutral-300"
                  }`}
                  title={f.name}
                >
                  <span className="inline-block rounded-full h-4 w-4 border" style={{ backgroundColor: f.hex }} />
                  <span className="text-sm">{f.name}</span>
                  {!!f.priceAdj && (
                    <span className="text-xs text-neutral-500">
                      ({f.priceAdj > 0 ? "+" : ""}R$ {f.priceAdj.toFixed(2)})
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {sizes.length > 0 && (
          <div>
            <div className="text-sm font-medium mb-2">Tamanho</div>
            <div className="flex flex-wrap gap-2">
              {sizes.map(s => {
                const label = `${s.diameterIn}${s.widthIn ? `x${s.widthIn}` : ""}`;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSizeId(s.id)}
                    className={`h-9 px-3 border text-sm transition ${
                      sizeId === s.id ? "border-neutral-900" : "border-neutral-300"
                    }`}
                    title={label}
                  >
                    {label}
                    {!!s.priceAdj && (
                      <span className="ml-2 text-xs text-neutral-500">
                        ({s.priceAdj > 0 ? "+" : ""}R$ {s.priceAdj.toFixed(2)})
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="text-lg font-medium">
            R$ {unitPrice.toFixed(2)} <span className="text-sm text-neutral-500">/ un.</span>
            {qty > 1 && <span className="ml-2 text-neutral-700 text-sm">Total: R$ {total.toFixed(2)}</span>}
          </div>

          <div className="flex items-center border overflow-hidden">
            <button type="button" onClick={() => setQty(q => Math.max(1, q - 1))} className="px-3 py-2">−</button>
            <input
              value={qty}
              onChange={e => setQty(Math.max(1, Number(e.target.value) || 1))}
              className="w-12 text-center outline-none"
              inputMode="numeric"
            />
            <button type="button" onClick={() => setQty(q => q + 1)} className="px-3 py-2">+</button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            disabled={isPending}
            onClick={addToCart}
            className="px-5 py-2 bg-neutral-900 text-white hover:bg-neutral-800 disabled:opacity-60"
          >
            {isPending ? "Adicionando..." : "Adicionar ao carrinho"}
          </button>
          {msg && <span className="text-sm text-green-600">{msg}</span>}
        </div>
      </div>
    </>
  );
}
