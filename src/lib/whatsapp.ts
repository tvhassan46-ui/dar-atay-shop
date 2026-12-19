export const WHATSAPP_NUMBER = "212610591514";
export const WHATSAPP_DISPLAY = "+212610591514";

export type OrderLine = {
  name: string;
  qty: number;
  price: number;
};

export type Customer = {
  name: string;
  phone: string;
  city: string;
  address: string;
  note?: string;
};

export function formatMAD(amount: number): string {
  return `${amount} MAD`;
}

export function lineTotal(line: OrderLine): number {
  return line.price * line.qty;
}

export function subtotal(lines: OrderLine[]): number {
  return lines.reduce((sum, line) => sum + lineTotal(line), 0);
}

/**
 * Plain-text order message. Readable on any phone, no markup.
 */
export function buildOrderMessage(
  lines: OrderLine[],
  customer?: Customer | null,
): string {
  const parts: string[] = ["Hello Dar Atay, I want to order:", ""];

  lines.forEach((line, index) => {
    parts.push(`${index + 1}. ${line.name}`);
    parts.push(
      `   Qty: ${line.qty} x ${formatMAD(line.price)} = ${formatMAD(
        lineTotal(line),
      )}`,
    );
  });

  parts.push("");
  parts.push(`Subtotal: ${formatMAD(subtotal(lines))}`);

  if (customer) {
    parts.push("");
    parts.push(`Name: ${customer.name || "-"}`);
    parts.push(`Phone: ${customer.phone || "-"}`);
    parts.push(`City: ${customer.city || "-"}`);
    parts.push(`Address: ${customer.address || "-"}`);
    parts.push(`Note: ${customer.note?.trim() || "No note"}`);
  }

  return parts.join("\n");
}

export function waLink(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function simpleOrderLink(productName: string, qty: number): string {
  const message = `Hello Dar Atay, I want to order:\n\n${productName} x ${qty}`;
  return waLink(message);
}
