import { FARM_DATA, type FishItem } from "@/data/farmData";

/**
 * Parses a fixed single rupee price from strings like "₹150 / pair" or "₹1,000".
 * Returns null for ranges ("₹150–200 / pair") or unpriced items so totals are never invented.
 */
export function parseSingleUnitPrice(price?: string): number | null {
  if (!price) return null;
  if (/[–-]/.test(price)) return null; // Range price — confirm on WhatsApp
  const match = price.match(/₹\s*([\d,]+)/);
  if (!match) return null;
  const num = Number(match[1].replace(/,/g, ""));
  return Number.isFinite(num) && num > 0 ? num : null;
}

/** Extracts lowest numeric price for sorting only; unpriced items return Infinity */
export function getSortablePrice(price?: string): number {
  if (!price) return Number.POSITIVE_INFINITY;
  const match = price.match(/₹\s*([\d,]+)/);
  if (!match) return Number.POSITIVE_INFINITY;
  const num = Number(match[1].replace(/,/g, ""));
  return Number.isFinite(num) ? num : Number.POSITIVE_INFINITY;
}

export type PriceBand = "all" | "under100" | "101-250" | "over250";

/** Filters items by numeric price band using the listed lower bound; unpriced items only match "all". */
export function matchesPriceBand(price: string | undefined, band: PriceBand): boolean {
  if (band === "all") return true;
  const num = getSortablePrice(price);
  if (!Number.isFinite(num)) return false;
  if (band === "under100") return num <= 100;
  if (band === "101-250") return num > 100 && num <= 250;
  return num > 250;
}

export function extractUnitLabel(price?: string): string {
  if (!price) return "";
  const slashIdx = price.indexOf("/");
  if (slashIdx === -1) return "";
  return price.slice(slashIdx + 1).trim();
}

export interface CartEntry {
  item: FishItem;
  qty: number;
}

export function computeCartSummary(entries: CartEntry[]) {
  let subtotal = 0;
  let totalUnits = 0;
  let unpricedOrRangeCount = 0;

  for (const { item, qty } of entries) {
    totalUnits += qty;
    const unitPrice = parseSingleUnitPrice(item.price);
    if (unitPrice !== null) {
      subtotal += unitPrice * qty;
    } else {
      unpricedOrRangeCount += qty;
    }
  }

  return { subtotal, totalUnits, unpricedOrRangeCount };
}

export function formatRupees(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function buildBulkOrderWhatsAppUrl(
  entries: CartEntry[],
  customerName?: string,
  pinOrCity?: string
): string {
  const { subtotal, totalUnits, unpricedOrRangeCount } =
    computeCartSummary(entries);

  const lines: string[] = [
    "Hi Midhula Farm Hut, I would like to order these items together:",
    "",
  ];

  entries.forEach(({ item, qty }, index) => {
    const unitPrice = parseSingleUnitPrice(item.price);
    const priceLabel = item.price ?? "Price to confirm";
    const lineTotal =
      unitPrice !== null ? ` = ${formatRupees(unitPrice * qty)}` : "";
    lines.push(
      `${index + 1}. ${item.name} × ${qty} (${priceLabel})${lineTotal}`
    );
  });

  lines.push("");
  lines.push(`Total quantity: ${totalUnits}`);
  if (subtotal > 0) {
    lines.push(
      unpricedOrRangeCount > 0
        ? `Estimated subtotal (fixed-price items): ${formatRupees(subtotal)} + ${unpricedOrRangeCount} item(s) to confirm`
        : `Estimated subtotal: ${formatRupees(subtotal)}`
    );
  }
  if (customerName?.trim()) lines.push(`Name: ${customerName.trim()}`);
  if (pinOrCity?.trim()) lines.push(`City / PIN: ${pinOrCity.trim()}`);
  lines.push("");
  lines.push("Please confirm availability and courier charges.");

  return `https://wa.me/${FARM_DATA.business.whatsappNumber}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}
