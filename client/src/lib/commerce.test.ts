import { describe, expect, it } from "vitest";
import { calculateSubtotal, formatCurrency } from "./commerce";

describe("commerce utilities", () => {
  it("calculates a cart subtotal from line prices and quantities", () => {
    expect(calculateSubtotal([{ price: 148, quantity: 1 }, { price: 28, quantity: 2 }])).toBe(204);
  });

  it("formats checkout values as USD", () => {
    expect(formatCurrency(204)).toBe("$204.00");
  });
});
