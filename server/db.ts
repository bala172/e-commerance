import { desc, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { products, orders, type InsertProduct, type InsertOrder, type Product, type Order } from "../drizzle/schema";

let db: ReturnType<typeof drizzle> | null = null;

function getDb() {
  if (!db) {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required for commerce data");
    db = drizzle(process.env.DATABASE_URL);
  }
  return db;
}

export async function listProducts(): Promise<Product[]> {
  return getDb().select().from(products).orderBy(desc(products.createdAt));
}

export async function createProductRecord(input: InsertProduct) {
  const result = await getDb().insert(products).values(input);
  const id = Number(result[0].insertId);
  const rows = await getDb().select().from(products).where(eq(products.id, id)).limit(1);
  return rows[0];
}

export async function updateProductRecord(id: number, input: Partial<InsertProduct>) {
  await getDb().update(products).set(input).where(eq(products.id, id));
  const rows = await getDb().select().from(products).where(eq(products.id, id)).limit(1);
  return rows[0];
}

export async function deleteProductRecord(id: number) {
  await getDb().delete(products).where(eq(products.id, id));
}

export async function listOrders(): Promise<Order[]> {
  return getDb().select().from(orders).orderBy(desc(orders.createdAt));
}

export async function updateOrderStatusRecord(id: number, status: Order["status"]) {
  await getDb().update(orders).set({ status }).where(eq(orders.id, id));
  const rows = await getDb().select().from(orders).where(eq(orders.id, id)).limit(1);
  return rows[0];
}
