export type ProductInput = {
  name: string;
  description?: string;
  price: number;
  stock: number;
  category: string;
  imageUrl?: string;
};

export type CommerceProduct = ProductInput & { id: number };
export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";
export type CommerceOrder = { id: number; userId: number; totalAmount: number; status: OrderStatus };

export function validateProductInput(input: ProductInput) {
  if (!input.name.trim()) throw new Error("Product name is required");
  if (!Number.isFinite(input.price) || input.price < 0) throw new Error("Product price must be a non-negative number");
  if (!Number.isInteger(input.stock) || input.stock < 0) throw new Error("Product stock must be a non-negative integer");
  if (!input.category.trim()) throw new Error("Product category is required");
  return true;
}

export function createProduct(input: ProductInput, nextId: number): CommerceProduct {
  validateProductInput(input);
  return { ...input, name: input.name.trim(), category: input.category.trim(), id: nextId };
}

export function canTransitionOrderStatus(current: OrderStatus, next: OrderStatus) {
  const transitions: Record<OrderStatus, OrderStatus[]> = {
    pending: ["processing", "cancelled"],
    processing: ["shipped", "cancelled"],
    shipped: ["delivered"],
    delivered: [],
    cancelled: [],
  };
  return current === next || transitions[current].includes(next);
}

export function updateOrderStatus(order: CommerceOrder, next: OrderStatus): CommerceOrder {
  if (!canTransitionOrderStatus(order.status, next)) throw new Error(`Cannot move an order from ${order.status} to ${next}`);
  return { ...order, status: next };
}
