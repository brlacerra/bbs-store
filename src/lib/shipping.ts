export type ShippingMethod = "intl_economy" | "intl_express" | "intl_priority";

const TABLE: Record<ShippingMethod, {
  base: number;
  perKg: number;
  distance: number;
  eta: [number, number];
}> = {
  intl_economy:  { base: 280, perKg: 16, distance: 1.10, eta: [15, 35] },
  intl_express:  { base: 420, perKg: 28, distance: 1.20, eta: [8, 20] },
  intl_priority: { base: 550, perKg: 35, distance: 1.25, eta: [5, 12] },
};

export type ShippingQuoteInput = {
  subtotalBRL: number;
  totalWeightKg: number;
  destinationCountry: string;
  destinationState?: string;
  shippingMethod: ShippingMethod;
};

export type ShippingQuote = {
  method: ShippingMethod;
  shippingCost: number;
  importTax: number;
  icms: number;
  handlingFee: number;
  total: number;
  etaMinDays: number;
  etaMaxDays: number;
  breakdown: { baseFreight: number; perKg: number; distanceFactor: number };
};

function normalizeShippingMethod(m?: unknown): ShippingMethod {
  if (m === "intl_economy" || m === "intl_express" || m === "intl_priority") return m;
  return "intl_express"; // default seguro
}

export function getShippingQuote(inp: ShippingQuoteInput): ShippingQuote {
  const method = normalizeShippingMethod(inp.shippingMethod);
  const cfg = TABLE[method]; // nunca undefined

  const baseFreight = cfg.base;
  const perKg = cfg.perKg * Math.max(0, inp.totalWeightKg) * cfg.distance;
  const shippingCost = round2(baseFreight + perKg);

  const cif = inp.subtotalBRL + shippingCost;
  const importTax = round2(cif * 0.60);
  const icms = round2((cif + importTax) * 0.18);
  const handlingFee = 95;
  const total = round2(inp.subtotalBRL + shippingCost + importTax + icms + handlingFee);

  return {
    method,
    shippingCost,
    importTax,
    icms,
    handlingFee,
    total,
    etaMinDays: cfg.eta[0],
    etaMaxDays: cfg.eta[1],
    breakdown: { baseFreight, perKg: round2(perKg), distanceFactor: cfg.distance },
  };
}

export function round2(n: number) {
  return Math.round(n * 100) / 100;
}

export function estimateItemWeightKg(sizeText?: string): number {
  if (!sizeText) return 11;
  const m = sizeText.match(/(\d{2})/);
  const d = m ? Number(m[1]) : 19;
  if (d <= 18) return 10;
  if (d === 19) return 11;
  return 12;
}
