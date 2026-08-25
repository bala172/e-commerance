import { useMemo, useState } from "react";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  ClipboardList,
  LayoutDashboard,
  Menu,
  Package,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Tag,
  Trash2,
  Truck,
  Users,
  X,
} from "lucide-react";

type Category = "All products" | "Desk" | "Home" | "Travel";
type Product = { id: number; name: string; category: Exclude<Category, "All products">; price: number; stock: number; badge?: string; color: string; image: string; description: string };
type CartLine = Product & { quantity: number };

type Order = { id: string; customer: string; total: number; status: "Processing" | "Shipped" | "Delivered"; date: string; items: number };

const products: Product[] = [
  { id: 1, name: "Arc Desk Lamp", category: "Desk", price: 148, stock: 24, badge: "Best seller", color: "ochre", image: "/manus-storage/northstar-hero_1bed8997.jpg", description: "A warm, directional lamp with a weighted stone base." },
  { id: 2, name: "Field Notes Set", category: "Desk", price: 28, stock: 86, color: "sage", image: "/manus-storage/northstar-lifestyle_bbe2b69f.jpg", description: "Three soft-cover notebooks for ideas, lists, and little plans." },
  { id: 3, name: "Forma Ceramic Vase", category: "Home", price: 72, stock: 18, badge: "New", color: "clay", image: "/manus-storage/northstar-lifestyle_bbe2b69f.jpg", description: "A sculptural vessel with a matte hand-finished surface." },
  { id: 4, name: "Transit Pouch", category: "Travel", price: 46, stock: 42, color: "ink", image: "/manus-storage/northstar-hero_1bed8997.jpg", description: "An organized canvas pouch for cables, keys, and daily carry." },
  { id: 5, name: "Daybreak Mug", category: "Home", price: 32, stock: 57, color: "cream", image: "/manus-storage/northstar-lifestyle_bbe2b69f.jpg", description: "A balanced stoneware mug made for slow morning rituals." },
  { id: 6, name: "Carry-All Tote", category: "Travel", price: 64, stock: 11, badge: "Low stock", color: "rust", image: "/manus-storage/northstar-hero_1bed8997.jpg", description: "A sturdy everyday tote with a generous internal pocket." },
];

const orders: Order[] = [
  { id: "#NS-1048", customer: "Maya R.", total: 176, status: "Processing", date: "Today, 10:42", items: 2 },
  { id: "#NS-1047", customer: "Oliver K.", total: 72, status: "Shipped", date: "Today, 09:18", items: 1 },
  { id: "#NS-1046", customer: "Lena S.", total: 228, status: "Delivered", date: "Yesterday", items: 3 },
  { id: "#NS-1045", customer: "Theo B.", total: 46, status: "Processing", date: "Yesterday", items: 1 },
];

const money = (value: number) => `$${value.toFixed(2)}`;

function Brand() {
  return <div className="brand"><div className="brand-mark"><Sparkles size={18} /></div><div><strong>northstar</strong><span>supply co.</span></div></div>;
}

function StoreHeader({ cartCount, onCart, onShop, onAdmin, adminMode, onMenu }: { cartCount: number; onCart: () => void; onShop: () => void; onAdmin: () => void; adminMode: boolean; onMenu: () => void }) {
  return <header className="store-header"><button className="mobile-menu" onClick={onMenu} aria-label="Open menu"><Menu size={20} /></button><Brand /><nav className="main-nav"><button className={!adminMode ? "active" : ""} onClick={onShop}>Shop</button><button className={adminMode ? "active" : ""} onClick={onAdmin}>Admin</button><button>About</button></nav><div className="header-actions"><button className="header-search"><Search size={17} /><span>Search products</span><kbd>/</kbd></button><button className="cart-button" onClick={onCart} aria-label={`Cart with ${cartCount} items`}><ShoppingBag size={18} /><span>Bag</span>{cartCount > 0 && <b>{cartCount}</b>}</button><div className="account-chip">AM</div></div></header>;
}

function Storefront({ onCart, addToCart, onProduct }: { onCart: () => void; addToCart: (product: Product) => void; onProduct: (product: Product) => void }) {
  const [category, setCategory] = useState<Category>("All products");
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => products.filter(product => (category === "All products" || product.category === category) && product.name.toLowerCase().includes(query.toLowerCase())), [category, query]);
  return <>
    <section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot" />Curated for everyday life</div><h1>Objects with a <em>point of view.</em></h1><p>Thoughtful goods for focused work, slower mornings, and all the space between.</p><button className="primary-button" onClick={() => document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" })}>Shop the collection <ArrowRight size={16} /></button><div className="hero-note"><Check size={15} /> Free shipping on orders over $100</div></div><div className="hero-image"><img src="/manus-storage/northstar-hero_1bed8997.jpg" alt="Curated desk objects in warm morning light" /><div className="hero-caption"><span>01 / 06</span><strong>Made to be kept.</strong></div></div></section>
    <section className="promise-strip"><div><Truck size={17} /><span><strong>Fast, thoughtful dispatch</strong>Ships in 1–2 business days</span></div><div><Package size={17} /><span><strong>Built for the long run</strong>Materials with a lighter footprint</span></div><div><Sparkles size={17} /><span><strong>Small batch selection</strong>New finds every month</span></div></section>
    <section className="catalog" id="catalog"><div className="section-heading"><div><div className="eyebrow">The collection</div><h2>Good things, <em>well chosen.</em></h2></div><div className="catalog-tools"><label className="search-field"><Search size={16} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search collection" /></label><button className="filter-button"><SlidersHorizontal size={16} /> Filters</button></div></div><div className="category-row">{(["All products", "Desk", "Home", "Travel"] as Category[]).map(item => <button key={item} className={category === item ? "selected" : ""} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="product-grid">{filtered.map(product => <article className="product-card" key={product.id}><div className={`product-image ${product.color}`}><img src={product.image} alt={product.name} /><div className="product-badges">{product.badge && <span>{product.badge}</span>}<button onClick={() => addToCart(product)} aria-label={`Add ${product.name} to bag`}><Plus size={17} /></button></div></div><div className="product-info"><div><span className="product-category">{product.category}</span><button className="product-title" onClick={() => onProduct(product)}>{product.name}</button></div><strong>{money(product.price)}</strong></div><p>{product.description}</p><div className="product-meta"><span>{product.stock} in stock</span><button onClick={() => addToCart(product)}>Add to bag <ArrowRight size={14} /></button></div></article>)}</div>{filtered.length === 0 && <div className="empty-state"><Search size={20} /><strong>No products found</strong><span>Try another search or category.</span></div>}</section>
    <section className="editorial-callout"><div><div className="eyebrow">Northstar journal</div><h2>Make room for<br /><em>the everyday.</em></h2><p>A considered collection of objects that help a day feel a little more like your own.</p><button className="text-button">Read our approach <ArrowRight size={15} /></button></div><img src="/manus-storage/northstar-lifestyle_bbe2b69f.jpg" alt="Northstar product selection on a warm oak shelf" /></section>
  </>;
}

function AdminDashboard({ onBack }: { onBack: () => void }) {
  const [tab, setTab] = useState<"overview" | "products" | "orders">("overview");
  const [productRows, setProductRows] = useState(products);
  const [orderRows, setOrderRows] = useState(orders);
  const addProduct = async () => {
    const name = window.prompt("Product name");
    if (!name?.trim()) return;
    const price = Number(window.prompt("Price", "48"));
    const stock = Number(window.prompt("Stock", "20"));
    if (!Number.isFinite(price) || !Number.isInteger(stock)) return;
    const product = { ...products[0], id: Math.max(...productRows.map(item => item.id)) + 1, name: name.trim(), price, stock, badge: "New" };
    setProductRows(rows => [...rows, product]);
    try { await fetch("/api/products", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: product.name, price, stock, category: product.category, description: product.description }) }); } catch { /* frontend remains usable when API is offline */ }
  };
  const editProduct = async (product: typeof products[number]) => { const name = window.prompt("Product name", product.name); if (!name?.trim()) return; const price = Number(window.prompt("Price", String(product.price))); const stock = Number(window.prompt("Stock", String(product.stock))); if (!Number.isFinite(price) || !Number.isInteger(stock)) return; setProductRows(rows => rows.map(row => row.id === product.id ? { ...row, name: name.trim(), price, stock } : row)); try { await fetch(`/api/products/${product.id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: name.trim(), price: String(price), stock }) }); } catch { /* optimistic UI remains available */ } };
  const removeProduct = async (id: number) => { if (!window.confirm("Remove this product from the catalog?")) return; setProductRows(rows => rows.filter(row => row.id !== id)); try { await fetch(`/api/products/${id}`, { method: "DELETE" }); } catch { /* optimistic UI remains available */ } };
  return <section className="admin-page"><div className="admin-head"><div><div className="eyebrow">Operations center</div><h1>Good morning, Alex.</h1><p>Here’s what’s moving across Northstar today.</p></div><div className="admin-actions"><button className="outline-button" onClick={onBack}>View storefront</button><button className="primary-button small" onClick={addProduct}><Plus size={15} /> Add product</button></div></div><div className="admin-tabs">{([["overview", LayoutDashboard, "Overview"], ["products", Package, "Products"], ["orders", ClipboardList, "Orders"]] as const).map(([value, Icon, label]) => <button key={value} className={tab === value ? "active" : ""} onClick={() => setTab(value)}><Icon size={16} />{label}</button>)}</div>{tab === "overview" && <><div className="stat-grid"><div className="stat-card"><span>Net sales <BarChart3 size={16} /></span><strong>$8,492</strong><small className="positive">+12.8% <i>vs. last month</i></small></div><div className="stat-card"><span>Orders <ShoppingBag size={16} /></span><strong>184</strong><small className="positive">+8.4% <i>vs. last month</i></small></div><div className="stat-card"><span>Products <Package size={16} /></span><strong>42</strong><small>6 <i>low stock</i></small></div><div className="stat-card"><span>Customers <Users size={16} /></span><strong>1,284</strong><small className="positive">+4.2% <i>vs. last month</i></small></div></div><div className="admin-grid"><div className="panel chart-panel"><div className="panel-head"><div><span className="eyebrow">Sales overview</span><h2>Revenue this month</h2></div><button className="select-button">Last 30 days <ChevronDown size={14} /></button></div><div className="chart"><div className="chart-value">$8,492 <span>+12.8%</span></div><div className="chart-bars">{[42, 58, 47, 70, 62, 76, 55, 88, 68, 81, 72, 96].map((height, index) => <div key={index} className={index === 11 ? "highlight" : ""} style={{ height: `${height}%` }}><span /></div>)}</div><div className="chart-labels"><span>01 Aug</span><span>08 Aug</span><span>15 Aug</span><span>22 Aug</span><span>30 Aug</span></div></div></div><div className="panel activity-panel"><div className="panel-head"><div><span className="eyebrow">Live feed</span><h2>Recent activity</h2></div><button className="icon-link">View all <ArrowRight size={14} /></button></div><div className="activity-list"><div><span className="activity-icon rust"><ShoppingBag size={15} /></span><p><strong>New order #NS-1048</strong><small>Maya R. · 2 items</small></p><b>$176</b></div><div><span className="activity-icon sage"><Package size={15} /></span><p><strong>Stock updated</strong><small>Arc Desk Lamp · +12 units</small></p><b>Done</b></div><div><span className="activity-icon cream"><Users size={15} /></span><p><strong>New customer</strong><small>jordan@studio.co</small></p><b>Now</b></div></div></div></div></>}{tab === "products" && <div className="panel table-panel"><div className="panel-head"><div><span className="eyebrow">Inventory</span><h2>Product catalog</h2></div><button className="select-button">All categories <ChevronDown size={14} /></button></div><div className="table-wrap"><table><thead><tr><th>Product</th><th>Category</th><th>Price</th><th>Stock</th><th>Status</th><th>Actions</th></tr></thead><tbody>{productRows.map(product => <tr key={product.id}><td><div className="table-product"><img src={product.image} alt="" /><strong>{product.name}</strong></div></td><td>{product.category}</td><td>{money(product.price)}</td><td>{product.stock}</td><td><span className={`status-pill ${product.stock < 15 ? "warning" : "good"}`}>{product.stock < 15 ? "Low stock" : "In stock"}</span></td><td><div className="table-actions"><button onClick={() => editProduct(product)}>Edit</button><button onClick={() => removeProduct(product.id)}>Delete</button></div></td></tr>)}</tbody></table></div></div>}{tab === "orders" && <div className="panel table-panel"><div className="panel-head"><div><span className="eyebrow">Order queue</span><h2>Recent orders</h2></div><button className="select-button">All statuses <ChevronDown size={14} /></button></div><div className="table-wrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Date</th></tr></thead><tbody>{orderRows.map(order => <tr key={order.id}><td><strong>{order.id}</strong></td><td>{order.customer}</td><td>{order.items}</td><td>{money(order.total)}</td><td><select className={`status-select ${order.status.toLowerCase()}`} value={order.status} onChange={async event => { const status = event.target.value as Order["status"]; setOrderRows(rows => rows.map(row => row.id === order.id ? { ...row, status } : row)); try { await fetch(`/api/orders/${order.id.replace(/\\D/g, "")}/status`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: status.toLowerCase() }) }); } catch { /* keep optimistic admin state */ } }} aria-label={`Update status for ${order.id}`}><option>Processing</option><option>Shipped</option><option>Delivered</option></select></td><td>{order.date}</td></tr>)}</tbody></table></div></div>}</section>;
}

function CartDrawer({ lines, onClose, onRemove, onChange, onCheckout }: { lines: CartLine[]; onClose: () => void; onRemove: (id: number) => void; onChange: (id: number, quantity: number) => void; onCheckout: () => void }) {
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
  return <><button className="drawer-scrim" onClick={onClose} aria-label="Close cart" /><aside className="cart-drawer"><div className="drawer-head"><div><div className="eyebrow">Your selection</div><h2>Your bag <span>{lines.length}</span></h2></div><button className="close-button" onClick={onClose} aria-label="Close cart"><X size={19} /></button></div>{lines.length === 0 ? <div className="cart-empty"><ShoppingBag size={29} /><strong>Your bag is empty</strong><p>Start with something you’ll reach for every day.</p><button className="primary-button" onClick={onClose}>Continue shopping</button></div> : <><div className="cart-lines">{lines.map(line => <div className="cart-line" key={line.id}><img src={line.image} alt="" /><div><strong>{line.name}</strong><span>{money(line.price)}</span><div className="quantity"><button onClick={() => onChange(line.id, line.quantity - 1)}>−</button><b>{line.quantity}</b><button onClick={() => onChange(line.id, line.quantity + 1)}>+</button></div></div><button className="remove-button" onClick={() => onRemove(line.id)} aria-label={`Remove ${line.name}`}><Trash2 size={15} /></button></div>)}</div><div className="cart-footer"><div><span>Subtotal</span><strong>{money(subtotal)}</strong></div><p>Shipping and taxes calculated at checkout.</p><button className="primary-button checkout-button" onClick={onCheckout}>Continue to checkout <ArrowRight size={16} /></button></div></>}</aside></>;
}

function ProductModal({ product, onClose, onAdd }: { product: Product; onClose: () => void; onAdd: (product: Product) => void }) {
  return <div className="modal-layer"><button className="modal-scrim" onClick={onClose} aria-label="Close product details" /><section className="product-modal" role="dialog" aria-modal="true" aria-label={`${product.name} details`}><button className="close-button modal-close" onClick={onClose} aria-label="Close details"><X size={19} /></button><img src={product.image} alt={product.name} /><div className="product-modal-copy"><span className="eyebrow">{product.category} / {product.stock} in stock</span><h2>{product.name}</h2><strong>{money(product.price)}</strong><p>{product.description} Designed for daily use with a quiet, durable finish that gets better with time.</p><div className="modal-actions"><button className="primary-button" onClick={() => { onAdd(product); onClose(); }}>Add to bag <ShoppingBag size={15} /></button><button className="text-button" onClick={onClose}>Keep browsing</button></div></div></section></div>;
}

function CheckoutModal({ lines, onClose }: { lines: CartLine[]; onClose: () => void }) {
  const total = lines.reduce((sum, line) => sum + line.price * line.quantity, 0);
  return <div className="modal-layer"><button className="modal-scrim" onClick={onClose} aria-label="Close checkout" /><section className="checkout-modal" role="dialog" aria-modal="true" aria-label="Checkout order summary"><button className="close-button modal-close" onClick={onClose} aria-label="Close checkout"><X size={19} /></button><div className="eyebrow">Order summary / Demo checkout</div><h2>One last look.</h2><p className="checkout-lede">This checkout is in demo mode. No payment will be collected and no order will be submitted.</p><div className="checkout-summary">{lines.map(line => <div key={line.id}><span>{line.name} × {line.quantity}</span><strong>{money(line.price * line.quantity)}</strong></div>)}<div className="checkout-total"><span>Total</span><strong>{money(total)}</strong></div></div><button className="primary-button checkout-button" onClick={onClose}>Back to bag <ArrowRight size={16} /></button></section></div>;
}

export default function Home() {
  const [adminMode, setAdminMode] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const addToCart = (product: Product) => setCart(lines => { const existing = lines.find(line => line.id === product.id); return existing ? lines.map(line => line.id === product.id ? { ...line, quantity: line.quantity + 1 } : line) : [...lines, { ...product, quantity: 1 }]; });
  const changeQuantity = (id: number, quantity: number) => setCart(lines => quantity < 1 ? lines.filter(line => line.id !== id) : lines.map(line => line.id === id ? { ...line, quantity } : line));
  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);
  return <div className="commerce-app"><StoreHeader cartCount={cartCount} onCart={() => setCartOpen(true)} onShop={() => setAdminMode(false)} onAdmin={() => setAdminMode(true)} adminMode={adminMode} onMenu={() => setMobileMenu(value => !value)} />{mobileMenu && <div className="mobile-nav"><button onClick={() => { setAdminMode(false); setMobileMenu(false); }}>Shop</button><button onClick={() => { setAdminMode(true); setMobileMenu(false); }}>Admin</button><button>About</button></div>}<main>{adminMode ? <AdminDashboard onBack={() => setAdminMode(false)} /> : <Storefront onCart={() => setCartOpen(true)} addToCart={addToCart} onProduct={setSelectedProduct} />}</main><footer className="store-footer"><Brand /><span>Thoughtful goods, considered daily.</span><span>© 2026 Northstar Supply Co.</span></footer>{cartOpen && <CartDrawer lines={cart} onClose={() => setCartOpen(false)} onRemove={id => setCart(lines => lines.filter(line => line.id !== id))} onChange={changeQuantity} onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }} />}{selectedProduct && <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAdd={addToCart} />}{checkoutOpen && <CheckoutModal lines={cart} onClose={() => setCheckoutOpen(false)} />}</div>;
}
