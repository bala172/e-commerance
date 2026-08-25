import { describe, expect, it } from "vitest";
import { canTransitionOrderStatus, createProduct, updateOrderStatus, validateProductInput } from "./commerce";

describe("commerce business rules", () => {
  it("creates a normalized product after validating inventory fields", () => {
    const product = createProduct({ name: "  Arc Lamp ", price: 148, stock: 4, category: "Desk" }, 7);
    expect(product).toMatchObject({ id: 7, name: "Arc Lamp", price: 148, stock: 4, category: "Desk" });
  });

  it("rejects invalid product values", () => {
    expect(() => validateProductInput({ name: "", price: -1, stock: 1.2, category: "" })).toThrow();
  });

  it("allows only valid order status transitions", () => {
    expect(canTransitionOrderStatus("processing", "shipped")).toBe(true);
    expect(canTransitionOrderStatus("delivered", "processing")).toBe(false);
    expect(updateOrderStatus({ id: 1, userId: 2, totalAmount: 72, status: "pending" }, "processing").status).toBe("processing");
  });
});
