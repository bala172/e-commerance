export type CommerceLine = { price: number; quantity: number };

export function calculateSubtotal(lines: CommerceLine[]) {
  return lines.reduce((total, line) => total + line.price * line.quantity, 0);
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}
