import { decimal, foreignKey, int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(), openId: varchar("openId", { length: 64 }).notNull().unique(), name: text("name"), email: varchar("email", { length: 320 }), loginMethod: varchar("loginMethod", { length: 64 }), role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(), createdAt: timestamp("createdAt").defaultNow().notNull(), updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(), lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export const products = mysqlTable("products", {
  id: int("id").autoincrement().primaryKey(), name: varchar("name", { length: 255 }).notNull(), description: text("description"), price: decimal("price", { precision: 10, scale: 2 }).notNull(), stock: int("stock").default(0).notNull(), imageUrl: varchar("image_url", { length: 500 }), category: varchar("category", { length: 80 }).notNull(), createdAt: timestamp("created_at").defaultNow().notNull(), updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export const orders = mysqlTable("orders", {
  id: int("id").autoincrement().primaryKey(), userId: int("user_id").notNull(), totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(), status: mysqlEnum("status", ["pending", "processing", "shipped", "delivered", "cancelled"]).default("pending").notNull(), createdAt: timestamp("created_at").defaultNow().notNull(), updatedAt: timestamp("updated_at").defaultNow().onUpdateNow().notNull(),
});

export const orderItems = mysqlTable("order_items", {
  id: int("id").autoincrement().primaryKey(), orderId: int("order_id").notNull(), productId: int("product_id").notNull(), quantity: int("quantity").notNull(), priceAtTime: decimal("price_at_time", { precision: 10, scale: 2 }).notNull(),
}, table => ({ orderFk: foreignKey({ columns: [table.orderId], foreignColumns: [orders.id], name: "order_items_order_fk" }), productFk: foreignKey({ columns: [table.productId], foreignColumns: [products.id], name: "order_items_product_fk" }) }));

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type Product = typeof products.$inferSelect;
export type InsertProduct = typeof products.$inferInsert;
export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;
export type OrderItem = typeof orderItems.$inferSelect;
export type InsertOrderItem = typeof orderItems.$inferInsert;
