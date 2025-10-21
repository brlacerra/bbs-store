"use client";
import Link from "next/link";
import { useMemo, useState } from "react";

type Finish = { id: number; name: string; hex: string };

export default function WheelCard(props: {
  slug: string;
  name: string;
  manufacturing: "FORJADA" | "FLOW_FORMING" | "FUNDICAO";
  sizesText: string;
  finishes: Finish[];
  imagesByFinish: Record<string, string>;
  fallbackImage: string | null;
}) {
  const { slug, name, manufacturing, sizesText, finishes, imagesByFinish, fallbackImage } = props;

  const defaultFinishId = useMemo(
    () => finishes[0]?.id ?? undefined,
    [finishes]
  );

  const [activeFinishId, setActiveFinishId] = useState<number | undefined>(defaultFinishId);

  const imageUrl =
    (activeFinishId && imagesByFinish[String(activeFinishId)]) ||
    fallbackImage ||
    null;

  const manufLabel =
    manufacturing === "FORJADA"
      ? "FORGING"
      : manufacturing === "FLOW_FORMING"
      ? "FLOW FORMING"
      : "CASTING";

  const manufClass =
    manufacturing === "FORJADA"
      ? "bg-yellow-500 text-white"
      : manufacturing === "FLOW_FORMING"
      ? "bg-neutral-400 text-white"
      : "bg-black text-white";

  return (
    <div className="group border overflow-hidden hover:shadow-md transition bg-white">
      <div className="aspect-square bg-neutral-50 flex items-center justify-center">
        {imageUrl ? (
          <img src={imageUrl} alt={name} className="w-full md:w-80 h-full object-contain" />
        ) : (
          <div className="w-full h-full grid place-content-center text-sm text-neutral-500">
            Imagem indisponível
          </div>
        )}
      </div>

      <div className="p-4 space-y-2 flex flex-col items-center justify-center">
        <div className="text-2xl font-medium text-neutral-600">{name}</div>

        <div className="flex items-center gap-2 text-[11px]">
          <span className={`px-2 py-0.5  ${manufClass}`}>{manufLabel}</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-neutral-500">Size: {sizesText}</span>
        </div>

        {finishes.length > 0 && (
          <div className="flex items-center gap-2 pt-1">
            {finishes.map((f) => {
              const selected = activeFinishId === f.id;
              return (
                <button
                  key={f.id}
                  onClick={() => setActiveFinishId(f.id)}
                  title={f.name}
                  className={`h-5 w-5 rounded-full border ${selected ? "ring-2 ring-black" : "border-neutral-300"}`}
                  style={{ background: f.hex }}
                  aria-label={f.name}
                />
              );
            })}
          </div>
        )}

        <div className="pt-2">
          <Link
            href={`/products/${slug}`}
            className="inline-flex items-center gap-2 text-sm font-medium hover:underline"
          >
            IR PARA PÁGINA
            <span aria-hidden>›</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
