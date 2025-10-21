import { computeUnitPrice, subtotalFromCartItems } from "@/lib/pricing";

type Item = {
  quantity: number;
  wheel: { basePrice: any };
  finish?: { priceAdj: any } | null;
  size?: { priceAdj: any; diameterIn: number | null; widthIn: any | null } | null;
};

export default function CartSummary({ items }: { items: Item[] }) {
  const subtotal = subtotalFromCartItems(items);
  return (
    <div className="border p-4 space-y-2 mb-5">
      <h2 className="font-medium">Resumo</h2>
      <div className="text-sm flex justify-between">
        <span>Subtotal</span>
        <span>R$ {subtotal.toFixed(2)}</span>
      </div>
      <div className="text-xs text-neutral-500">
        Frete e impostos calculados no próximo passo.
      </div>
    </div>
  );
}
