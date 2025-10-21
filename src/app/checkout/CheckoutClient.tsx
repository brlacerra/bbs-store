"use client";
import { useEffect, useMemo, useState } from "react";
import AddressForm, { type Address } from "@/app/components/address/AddressForm";
import Image from "next/image";

type StepKey = "address" | "shipping" | "payment" | "review";
const steps: Array<{ key: StepKey; label: string }> = [
  { key: "address", label: "ENDEREÇO" },
  { key: "shipping", label: "ENVIO" },
  { key: "payment", label: "PAGAMENTO" },
  { key: "review", label: "REVIEW" },
];

const PAYMENT_METHODS = [
  { key: "credit_card", src: "/payments/cards.png", label: "Cartão de crédito" },
  { key: "pix", src: "/payments/pix.png", label: "PIX" },
  { key: "boleto", src: "/payments/boleto.png", label: "Boleto" },
] as const;

type PayKey = typeof PAYMENT_METHODS[number]["key"];
const PAY_LABEL = Object.fromEntries(
  PAYMENT_METHODS.map(m => [m.key, m.label])
) as Record<PayKey, string>;

type ShippingMethod = "intl_economy" | "intl_express" | "intl_priority";

const SHIPPING_LABEL: Record<ShippingMethod, string> = {
  intl_economy: "Econômico (55–85 dias)",
  intl_express: "Express (40–60 dias)",
  intl_priority: "Priority (35–45 dias)",
};


export default function CheckoutClient({
  addresses,
  hasItems,
}: {
  addresses: Address[];
  hasItems: boolean;
}) {
  const [step, setStep] = useState<StepKey>("address");

  const [addressesState, setAddressesState] = useState<Address[]>(addresses);
  const [addressId, setAddressId] = useState<string | null>(
    addresses.find(a => a.isDefault)?.id ?? addresses[0]?.id ?? null
  );
  const [showCreate, setShowCreate] = useState(false);

  const [quote, setQuote] = useState<any>(null);
  const [shippingMethod, setShippingMethod] = useState<"intl_economy" | "intl_express" | "intl_priority">("intl_express");
  const [paymentMethod, setPaymentMethod] = useState<PayKey>("credit_card");
  const [loading, setLoading] = useState(false);

  const addr = useMemo(() => addressesState.find(a => a.id === addressId) ?? null,
    [addressesState, addressId]);

  useEffect(() => { setQuote(null); }, [shippingMethod]);

  const canGoShipping = !!addressId;
  const canGoPayment = !!quote;
  const canGoReview = !!quote && !!addressId;

  function isEnabled(target: StepKey) {
    if (target === "address") return true;
    if (target === "shipping") return canGoShipping;
    if (target === "payment") return canGoPayment;
    if (target === "review") return canGoReview;
    return false;
  }

  useEffect(() => {
    let cancelled = false;
    async function run() {
      if (step !== "shipping" || !addressId) return;
      setLoading(true);
      try {
        const res = await fetch("/api/checkout/quote", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ addressId, shippingMethod }), // << envia método
          cache: "no-store",
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || "Falha ao calcular frete");
        if (!cancelled) setQuote(data);
      } catch {
        if (!cancelled) setQuote(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    run();
    return () => { cancelled = true; };
  }, [step, addressId, shippingMethod]);
  if (!hasItems) return <div className="p-6">Seu carrinho está vazio.</div>;

  return (
    <div className="max-w-4xl mx-auto min-h-[60vh] p-6 space-y-6">
      <h1 className="text-2xl font-semibold">CHECKOUT</h1>

      <nav className="gap-2 text-sm">
        {steps.map(({ key, label }) => {
          const active = step === key;
          const enabled = isEnabled(key);
          return (
            <button
              key={key}
              type="button"
              onClick={() => enabled && setStep(key)}
              disabled={!enabled}
              className={[
                "px-4 py-2 mr-2 mt-2 transition text-md",
                active ? "bg-black text-white"
                  : enabled ? "bg-neutral-200 hover:bg-neutral-300"
                    : "bg-neutral-100 text-neutral-400 cursor-not-allowed",
              ].join(" ")}
            >
              {label}
            </button>
          );
        })}
      </nav>

      {step === "address" && (
        <section className="space-y-4">
          <h2 className="text-lg font-medium">Endereço de entrega</h2>

          {!addressesState.length ? (
            <div className="border p-4 space-y-3">
              <p>Você não possui endereços.</p>
              {!showCreate ? (
                <button onClick={() => setShowCreate(true)}
                  className="px-3 py-2 border text-sm hover:bg-neutral-50 hover:text-red-600 cursor:pointer">
                  Adicionar endereço
                </button>
              ) : (
                <AddressForm
                  mode="create"
                  initialIsDefault={true}
                  onCancel={() => setShowCreate(false)}
                  onSaved={(a) => {
                    setAddressesState(prev => [a, ...prev]);
                    setAddressId(a.id);
                    setShowCreate(false);
                  }}
                />
              )}
            </div>
          ) : (
            <>
              <div className="grid gap-3">
                {addressesState.map((a) => (
                  <label key={a.id} className="flex items-center gap-3 border p-3">
                    <input
                      type="radio"
                      name="address"
                      checked={addressId === a.id}
                      onChange={() => setAddressId(a.id)}
                    />
                    <div>
                      <div className="font-medium">
                        {a.label ?? "Endereço"} {a.isDefault ? <span className="text-[10px] ml-2 px-2 py-0.5 bg-neutral-100 border">Padrão</span> : null}
                      </div>
                      <div className="text-sm text-neutral-600">
                        {(a.recipient ?? "—")} — {a.street}, {a.number ?? "s/n"} — {a.city}/{a.state} — {a.postalCode}
                      </div>
                    </div>
                  </label>
                ))}
              </div>

              <div className="flex gap-3">
                {!showCreate ? (
                  <button onClick={() => setShowCreate(true)} className="underline">
                    Adicionar endereço
                  </button>
                ) : null}
                <button
                  type="button"
                  className="ml-auto px-4 py-2 bg-black text-white disabled:opacity-50 hover:bg-neutral-800"
                  onClick={() => setStep("shipping")}
                  disabled={!addressId}
                >
                  Continuar
                </button>
              </div>
              {showCreate && (
                <div className="mt-3 border p-3">
                  <AddressForm
                    mode="create"
                    initialIsDefault={addressesState.every(a => !a.isDefault)}  // se ninguém é padrão, marca esse
                    onCancel={() => setShowCreate(false)}
                    onSaved={(a) => {
                      setAddressesState(prev => [a, ...prev]);
                      setAddressId(a.id);
                      setShowCreate(false);
                    }}
                  />
                </div>
              )}
            </>
          )}
        </section>
      )}

      {step === "shipping" && (
        <section className="space-y-4">
          <h2 className="text-lg font-medium">Frete & impostos</h2>
          <div className="text-sm text-neutral-600">
            Entrega para: {addr ? `${addr.city}/${addr.state} — ${addr.country}` : "-"}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select className="px-3 py-1 m-2" value={shippingMethod} onChange={e => setShippingMethod(e.target.value as ShippingMethod)}>
              {(Object.keys(SHIPPING_LABEL) as ShippingMethod[]).map(k => (
                <option key={k} value={k}>{SHIPPING_LABEL[k]}</option>
              ))}
            </select>

          </div>

          {quote && (
            <div className="border p-4 text-sm">
              <div className="mb-2 text-neutral-700">
                Prazo estimado: {quote.etaMinDays}–{quote.etaMaxDays} dias
              </div>
              <Row label="Subtotal" value={quote.subtotal} />
              <Row label="Frete" value={quote.shippingCost} />
              <Row label="Importação (60%)" value={quote.importTax} />
              <Row label="ICMS (18%)" value={quote.icms} />
              <Row label="Manuseio" value={quote.handlingFee} />
              <hr className="my-2" />
              <Row label="Total" value={quote.total} bold />
            </div>
          )}
          <div className="flex gap-3">
            <button className="px-3 py-1 border hover:bg-neutral-200" onClick={() => setStep("address")}>Voltar</button>
            <button
              className="ml-auto px-4 py-2 bg-black text-white hover:bg-neutral-800"
              onClick={() => setStep("payment")}
              disabled={!quote || loading}
            >
              {loading ? "Calculando..." : "Continuar"}
            </button>
          </div>
        </section>
      )}

      {step === "payment" && (
        <section className="space-y-4">
          <h2 className="text-lg font-medium">Pagamento</h2>

          <div className="grid gap-2 border p-3">
            {PAYMENT_METHODS.map((m) => {
              const checked = paymentMethod === m.key;
              return (
                <label
                  key={m.key}
                  className={[
                    "flex items-center gap-3 border p-2 cursor-pointer",
                    checked ? "ring ring-neutral-400" : "hover:bg-neutral-50"
                  ].join(" ")}
                >
                  <input
                    type="radio"
                    name="pay"
                    className="sr-only"
                    checked={checked}
                    onChange={() => setPaymentMethod(m.key)}
                  />

                  <Image
                    src={m.src}
                    alt={m.label}
                    width={28}
                    height={18}
                    className="object-contain"
                    priority={false}
                  />

                  <span className="text-sm">{m.label}</span>

                  <span className="ml-auto text-xs text-neutral-500">
                    {m.key === "credit_card" ? "Visa, Master, Amex"
                      : m.key === "pix" ? "Instantâneo"
                        : "Compensação em até 3 dias"}
                  </span>
                </label>
              );
            })}
          </div>

          <div className="flex gap-3">
            <button className="px-3 py-1 border hover:bg-neutral-200" onClick={() => setStep("shipping")}>Voltar</button>
            <button className="ml-auto px-4 py-2 bg-black text-white hover:bg-neutral-800" onClick={() => setStep("review")} disabled={!quote}>
              Revisar pedido
            </button>
          </div>
        </section>

      )}

      {step === "review" && (
        <section className="space-y-4">
          <h2 className="text-lg font-medium">Revisão</h2>
          <ul className="border p-4 text-md">
            <li><b>Endereço:</b> {addr ? `${addr.street}, ${addr.number ?? "s/n"} — ${addr.city}/${addr.postalCode}. ${addr.state}, ${addr.country}` : "-"}</li>
            <li><b>Frete:</b> {SHIPPING_LABEL[shippingMethod]}</li>
            <li><b>Pagamento:</b> {PAY_LABEL[paymentMethod]}</li>
            {quote && <li><b>Total:</b> R$ {Number(quote.total).toFixed(2)}</li>}
          </ul>

          <div className="flex gap-3">
            <button className="px-3 py-1 border hover:bg-neutral-200" onClick={() => setStep("payment")}>Voltar</button>
            <button
              className="ml-auto px-4 py-2 bg-red-600 text-white hover:bg-red-800"
              onClick={async () => {
                if (!addr) return;
                const res = await fetch("/api/checkout/confirm", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ addressId: addr.id, shippingMethod, paymentMethod }),
                });
                const data = await res.json();
                if (data.orderId) window.location.href = `/orders/${data.orderId}`;
                else alert(data.error ?? "Falha ao confirmar pedido");
              }}
            >
              Confirmar pedido
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

function Row({ label, value, bold = false }: { label: string; value: unknown; bold?: boolean }) {
  const n = Number(value);
  const txt = Number.isFinite(n) ? `R$ ${n.toFixed(2)}` : "—";
  return (
    <div className={`flex justify-between ${bold ? "font-medium" : ""}`}>
      <span>{label}:</span>
      <span>{txt}</span>
    </div>
  );
}
