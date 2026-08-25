import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath } from "url";
import { createProduct, type OrderStatus } from "./commerce";
import { createProductRecord, deleteProductRecord, listOrders, listProducts, updateOrderStatusRecord, updateProductRecord } from "./db";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const server = createServer(app);
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "northstar-commerce" }));
app.get("/api/products", async (_req, res) => { try { res.json(await listProducts()); } catch (error) { res.status(500).json({ message: error instanceof Error ? error.message : "Unable to load products" }); } });
app.post("/api/products", async (req, res) => { try { const product = createProduct(req.body, Date.now()); const saved = await createProductRecord({ name: product.name, description: product.description, price: String(product.price), stock: product.stock, category: product.category, imageUrl: product.imageUrl }); res.status(201).json(saved); } catch (error) { res.status(400).json({ message: error instanceof Error ? error.message : "Invalid product" }); } });
app.patch("/api/products/:id", async (req, res) => { try { const product = await updateProductRecord(Number(req.params.id), req.body); if (!product) return res.status(404).json({ message: "Product not found" }); return res.json(product); } catch (error) { return res.status(400).json({ message: error instanceof Error ? error.message : "Invalid product update" }); } });
app.delete("/api/products/:id", async (req, res) => { try { await deleteProductRecord(Number(req.params.id)); return res.status(204).end(); } catch (error) { return res.status(400).json({ message: error instanceof Error ? error.message : "Unable to delete product" }); } });
app.get("/api/orders", async (_req, res) => { try { res.json(await listOrders()); } catch (error) { res.status(500).json({ message: error instanceof Error ? error.message : "Unable to load orders" }); } });
app.patch("/api/orders/:id/status", async (req, res) => { try { const updated = await updateOrderStatusRecord(Number(req.params.id), req.body.status as OrderStatus); if (!updated) return res.status(404).json({ message: "Order not found" }); return res.json(updated); } catch (error) { return res.status(400).json({ message: error instanceof Error ? error.message : "Invalid status transition" }); } });

const staticPath = process.env.NODE_ENV === "production" ? path.resolve(__dirname, "public") : path.resolve(__dirname, "..", "dist", "public");
app.use(express.static(staticPath));
app.get("*", (_req, res) => res.sendFile(path.join(staticPath, "index.html")));
const port = process.env.PORT || 3000;
server.listen(port, () => console.log(`Northstar commerce server running on port ${port}`));
