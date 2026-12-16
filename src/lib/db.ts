import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import { hashPassword } from "./password";
import type {
  Admin,
  Category,
  Order,
  OrderItem,
  Product,
  SiteSettings,
  Testimonial,
} from "./types";
import { DEFAULT_SETTINGS, SEED_CATEGORIES, SEED_PRODUCTS, SEED_TESTIMONIALS } from "./seed";
import { slugify } from "./utils";

const dataDir = path.join(process.cwd(), "data");
const dbFile = path.join(dataDir, "orezy.db");

function openDatabase() {
  fs.mkdirSync(dataDir, { recursive: true });
  const db = new DatabaseSync(dbFile);
  db.exec("PRAGMA journal_mode = WAL; PRAGMA busy_timeout = 5000; PRAGMA foreign_keys = ON;");
  db.exec(fs.readFileSync(path.join(process.cwd(), "sql", "schema.sql"), "utf8"));
  seed(db);
  return db;
}

const globalForDb = globalThis as unknown as { orezyDb?: DatabaseSync };
export const db = globalForDb.orezyDb ?? openDatabase();
if (process.env.NODE_ENV !== "production") globalForDb.orezyDb = db;

function seed(database: DatabaseSync) {
  const catCount = (database.prepare("SELECT COUNT(*) AS n FROM categories").get() as { n: number }).n;
  if (catCount === 0) {
    const insert = database.prepare(
      "INSERT INTO categories (name, slug, description, image, sort_order, active) VALUES (?,?,?,?,?,1)"
    );
    SEED_CATEGORIES.forEach((c, i) => insert.run(c.name, slugify(c.name), c.description, c.image, i));
  }
  const prodCount = (database.prepare("SELECT COUNT(*) AS n FROM products").get() as { n: number }).n;
  if (prodCount === 0) {
    const cats = database.prepare("SELECT id, name FROM categories").all() as { id: number; name: string }[];
    const insert = database.prepare(
      `INSERT INTO products (name, slug, description, price, compare_at_price, category_id, images, colors, sizes, stock, is_new, is_bestseller, active)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,?,1)`
    );
    SEED_PRODUCTS.forEach((p) => {
      const cat = cats.find((c) => c.name === p.category) ?? cats[0];
      insert.run(
        p.name,
        slugify(p.name),
        p.description,
        p.price,
        p.compare_at_price,
        cat?.id ?? null,
        JSON.stringify(p.images),
        JSON.stringify(p.colors),
        JSON.stringify(p.sizes),
        p.stock,
        p.is_new ? 1 : 0,
        p.is_bestseller ? 1 : 0
      );
    });
  }
  const testCount = (database.prepare("SELECT COUNT(*) AS n FROM testimonials").get() as { n: number }).n;
  if (testCount === 0) {
    const insert = database.prepare(
      "INSERT INTO testimonials (name, role, quote, avatar, active, sort_order) VALUES (?,?,?,?,1,?)"
    );
    SEED_TESTIMONIALS.forEach((t, i) => insert.run(t.name, t.role, t.quote, t.avatar, i));
  }
  const settings = database.prepare("SELECT value FROM settings WHERE key = 'site'").get() as
    | { value: string }
    | undefined;
  if (!settings) {
    database
      .prepare("INSERT INTO settings (key, value) VALUES ('site', ?)")
      .run(JSON.stringify(DEFAULT_SETTINGS));
  }
  const adminCount = (database.prepare("SELECT COUNT(*) AS n FROM admins").get() as { n: number }).n;
  if (adminCount === 0) {
    const email = process.env.ADMIN_EMAIL || "admin@orezyaccessories.com";
    const password = process.env.ADMIN_PASSWORD || "OrezyAdmin2026!";
    database
      .prepare("INSERT INTO admins (email, password_hash, name) VALUES (?,?,?)")
      .run(email, hashPassword(password), "OREZY Administrator");
    if (!process.env.ADMIN_PASSWORD) {
      console.warn(`[OREZY] Default admin created: ${email} / ${password} — change it in Settings.`);
    }
  }
}

function clone<T>(value: T): T {
  return structuredClone(value);
}

function parse<T>(value: unknown, fallback: T): T {
  if (typeof value !== "string") return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function hydrateProduct(row: Record<string, unknown>): Product {
  return clone({
    ...(row as unknown as Omit<Product, "images" | "colors" | "sizes">),
    images: parse<string[]>(row.images, []),
    colors: parse<string[]>(row.colors, []),
    sizes: parse<string[]>(row.sizes, []),
  } as Product);
}

function hydrateOrder(row: Record<string, unknown>): Order {
  return clone({
    ...(row as unknown as Omit<Order, "items">),
    items: parse<OrderItem[]>(row.items, []),
  } as Order);
}

/* ---------------- Categories ---------------- */

export function listCategories(includeInactive = true): Category[] {
  const rows = db
    .prepare(
      `SELECT c.*, (SELECT COUNT(*) FROM products p WHERE p.category_id = c.id AND p.active = 1) AS product_count
       FROM categories c ${includeInactive ? "" : "WHERE c.active = 1"}
       ORDER BY c.sort_order ASC, c.name ASC`
    )
    .all() as Record<string, unknown>[];
  return clone(rows as unknown as Category[]);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  const row = db.prepare("SELECT * FROM categories WHERE slug = ?").get(slug) as Category | undefined; return row ? clone(row) : undefined;
}

export function getCategoryById(id: number): Category | undefined {
  const row = db.prepare("SELECT * FROM categories WHERE id = ?").get(id) as Category | undefined; return row ? clone(row) : undefined;
}

export function saveCategory(input: Partial<Category> & { name: string }): Category {
  const existing = input.id ? getCategoryById(input.id) : undefined;
  const slug = input.slug?.trim() || slugify(input.name);
  if (existing) {
    db.prepare(
      `UPDATE categories SET name=?, slug=?, description=?, image=?, sort_order=?, active=? WHERE id=?`
    ).run(
      input.name,
      slug,
      input.description ?? "",
      input.image ?? "",
      input.sort_order ?? existing.sort_order,
      input.active ?? existing.active,
      existing.id
    );
    return getCategoryById(existing.id)!;
  }
  const max = (db.prepare("SELECT COALESCE(MAX(sort_order),0) AS n FROM categories").get() as { n: number }).n;
  const result = db
    .prepare("INSERT INTO categories (name, slug, description, image, sort_order, active) VALUES (?,?,?,?,?,?)")
    .run(input.name, slug, input.description ?? "", input.image ?? "", input.sort_order ?? max + 1, input.active ?? 1);
  return getCategoryById(Number(result.lastInsertRowid))!;
}

export function deleteCategory(id: number) {
  db.prepare("UPDATE products SET category_id = NULL WHERE category_id = ?").run(id);
  db.prepare("DELETE FROM categories WHERE id = ?").run(id);
}

export function reorderCategories(ids: number[]) {
  const stmt = db.prepare("UPDATE categories SET sort_order = ? WHERE id = ?");
  ids.forEach((id, i) => stmt.run(i, id));
}

/* ---------------- Products ---------------- */

type ProductFilters = {
  category?: string;
  search?: string;
  sort?: string;
  newOnly?: boolean;
  bestsellers?: boolean;
  onSale?: boolean;
  limit?: number;
};

export function listProducts(filters: ProductFilters = {}, includeInactive = false): Product[] {
  const where: string[] = [];
  const params: (string | number | null)[] = [];
  if (!includeInactive) where.push("p.active = 1");
  if (filters.category) {
    where.push("c.slug = ?");
    params.push(filters.category);
  }
  if (filters.search) {
    where.push("(p.name LIKE ? OR p.description LIKE ? OR c.name LIKE ?)");
    const q = `%${filters.search}%`;
    params.push(q, q, q);
  }
  if (filters.newOnly) where.push("p.is_new = 1");
  if (filters.bestsellers) where.push("p.is_bestseller = 1");
  if (filters.onSale) where.push("p.compare_at_price IS NOT NULL AND p.compare_at_price > p.price");

  let order = "p.created_at DESC, p.id DESC";
  if (filters.sort === "price-asc") order = "p.price ASC";
  if (filters.sort === "price-desc") order = "p.price DESC";
  if (filters.sort === "name") order = "p.name ASC";
  if (filters.sort === "featured") order = "p.is_bestseller DESC, p.is_new DESC, p.created_at DESC";

  const sql = `SELECT p.*, c.name AS category_name, c.slug AS category_slug
    FROM products p LEFT JOIN categories c ON c.id = p.category_id
    ${where.length ? `WHERE ${where.join(" AND ")}` : ""}
    ORDER BY ${order} ${filters.limit ? "LIMIT ?" : ""}`;
  if (filters.limit) params.push(filters.limit);
  return (db.prepare(sql).all(...params) as Record<string, unknown>[]).map(hydrateProduct);
}

export function getProductById(id: number): Product | undefined {
  const row = db
    .prepare(
      `SELECT p.*, c.name AS category_name, c.slug AS category_slug
       FROM products p LEFT JOIN categories c ON c.id = p.category_id WHERE p.id = ?`
    )
    .get(id) as Record<string, unknown> | undefined;
  return row ? hydrateProduct(row) : undefined;
}

export function getProductBySlug(slug: string): Product | undefined {
  const row = db
    .prepare(
      `SELECT p.*, c.name AS category_name, c.slug AS category_slug
       FROM products p LEFT JOIN categories c ON c.id = p.category_id WHERE p.slug = ?`
    )
    .get(slug) as Record<string, unknown> | undefined;
  return row ? hydrateProduct(row) : undefined;
}

export type ProductInput = {
  id?: number;
  name: string;
  description?: string;
  price: number;
  compare_at_price?: number | null;
  category_id?: number | null;
  images?: string[];
  colors?: string[];
  sizes?: string[];
  stock?: number;
  is_new?: boolean;
  is_bestseller?: boolean;
  active?: boolean;
};

export function saveProduct(input: ProductInput): Product {
  const existing = input.id ? getProductById(input.id) : undefined;
  const slug = existing?.slug || slugify(input.name) + "-" + Math.random().toString(36).slice(2, 6);
  const values = [
    input.name,
    slug,
    input.description ?? "",
    input.price,
    input.compare_at_price ?? null,
    input.category_id ?? null,
    JSON.stringify(input.images ?? []),
    JSON.stringify(input.colors ?? []),
    JSON.stringify(input.sizes ?? []),
    input.stock ?? 0,
    input.is_new ? 1 : 0,
    input.is_bestseller ? 1 : 0,
    input.active === false ? 0 : 1,
  ];
  if (existing) {
    db.prepare(
      `UPDATE products SET name=?, slug=?, description=?, price=?, compare_at_price=?, category_id=?, images=?, colors=?, sizes=?, stock=?, is_new=?, is_bestseller=?, active=? WHERE id=?`
    ).run(...values, existing.id);
    return getProductById(existing.id)!;
  }
  const result = db
    .prepare(
      `INSERT INTO products (name, slug, description, price, compare_at_price, category_id, images, colors, sizes, stock, is_new, is_bestseller, active)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)`
    )
    .run(...values);
  return getProductById(Number(result.lastInsertRowid))!;
}

export function deleteProduct(id: number) {
  db.prepare("DELETE FROM products WHERE id = ?").run(id);
}

/* ---------------- Orders ---------------- */

export function listOrders(): Order[] {
  return (db.prepare("SELECT * FROM orders ORDER BY created_at DESC, id DESC").all() as Record<string, unknown>[]).map(
    hydrateOrder
  );
}

export function getOrderByCode(code: string): Order | undefined {
  const row = db.prepare("SELECT * FROM orders WHERE code = ?").get(code) as Record<string, unknown> | undefined;
  return row ? hydrateOrder(row) : undefined;
}

export function createOrder(input: Omit<Order, "id" | "code" | "status" | "created_at">): Order {
  const code = "ORE-" + Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
  const result = db
    .prepare(
      `INSERT INTO orders (code, customer_name, customer_email, customer_phone, items, subtotal, delivery_preference, address, instructions, status)
       VALUES (?,?,?,?,?,?,?,?,?,'pending')`
    )
    .run(
      code,
      input.customer_name,
      input.customer_email,
      input.customer_phone,
      JSON.stringify(input.items),
      input.subtotal,
      input.delivery_preference,
      input.address,
      input.instructions
    );
  return getOrderByCode(code)!;
}

export function setOrderStatus(id: number, status: string) {
  db.prepare("UPDATE orders SET status = ? WHERE id = ?").run(status, id);
}

export function deleteOrder(id: number) {
  db.prepare("DELETE FROM orders WHERE id = ?").run(id);
}

/* ---------------- Testimonials ---------------- */

export function listTestimonials(includeInactive = false): Testimonial[] {
  return clone(
    db
      .prepare(
        `SELECT * FROM testimonials ${includeInactive ? "" : "WHERE active = 1"} ORDER BY sort_order ASC, id ASC`
      )
      .all() as Testimonial[]
  );
}

export function saveTestimonial(input: Partial<Testimonial> & { name: string; quote: string }): Testimonial {
  if (input.id && db.prepare("SELECT id FROM testimonials WHERE id = ?").get(input.id)) {
    db.prepare("UPDATE testimonials SET name=?, role=?, quote=?, avatar=?, active=?, sort_order=? WHERE id=?").run(
      input.name,
      input.role ?? "",
      input.quote,
      input.avatar ?? "",
      input.active ?? 1,
      input.sort_order ?? 0,
      input.id
    );
    return db.prepare("SELECT * FROM testimonials WHERE id = ?").get(input.id) as Testimonial;
  }
  const result = db
    .prepare("INSERT INTO testimonials (name, role, quote, avatar, active, sort_order) VALUES (?,?,?,?,?,?)")
    .run(input.name, input.role ?? "", input.quote, input.avatar ?? "", input.active ?? 1, input.sort_order ?? 99);
  return clone(db.prepare("SELECT * FROM testimonials WHERE id = ?").get(Number(result.lastInsertRowid)) as Testimonial);
}

export function deleteTestimonial(id: number) {
  db.prepare("DELETE FROM testimonials WHERE id = ?").run(id);
}

/* ---------------- Settings, messages, admins ---------------- */

export function getSettings(): SiteSettings {
  const row = db.prepare("SELECT value FROM settings WHERE key = 'site'").get() as { value: string };
  const stored = parse<Partial<SiteSettings>>(row.value, {});
  return {
    ...DEFAULT_SETTINGS,
    ...stored,
    brand: { ...DEFAULT_SETTINGS.brand, ...stored.brand },
    contact: { ...DEFAULT_SETTINGS.contact, ...stored.contact },
    socials: { ...DEFAULT_SETTINGS.socials, ...stored.socials },
    promotion: { ...DEFAULT_SETTINGS.promotion, ...stored.promotion },
    seo: { ...DEFAULT_SETTINGS.seo, ...stored.seo },
  };
}

export function saveSettings(settings: SiteSettings) {
  db.prepare("UPDATE settings SET value = ? WHERE key = 'site'").run(JSON.stringify(settings));
}

export function addNewsletter(email: string) {
  db.prepare("INSERT OR IGNORE INTO newsletter (email) VALUES (?)").run(email.trim().toLowerCase());
}

export function addMessage(input: { name: string; email: string; phone?: string; subject?: string; message: string }) {
  db.prepare("INSERT INTO messages (name, email, phone, subject, message) VALUES (?,?,?,?,?)").run(
    input.name,
    input.email,
    input.phone ?? "",
    input.subject ?? "",
    input.message
  );
}

export function listMessages() {
  return clone(db.prepare("SELECT * FROM messages ORDER BY created_at DESC").all());
}

export function getAdminByEmail(email: string): (Admin & { password_hash: string }) | undefined {
  return db.prepare("SELECT * FROM admins WHERE email = ?").get(email.toLowerCase()) as
    | (Admin & { password_hash: string })
    | undefined;
}

export function getAdminById(id: number): Admin | undefined {
  const row = db.prepare("SELECT id, email, name FROM admins WHERE id = ?").get(id) as Admin | undefined; return row ? clone(row) : undefined;
}

export function updateAdminPassword(id: number, hash: string) {
  db.prepare("UPDATE admins SET password_hash = ? WHERE id = ?").run(hash, id);
}

export function getStats() {
  const count = (sql: string) => (db.prepare(sql).get() as { n: number }).n;
  const totalProducts = count("SELECT COUNT(*) AS n FROM products");
  const totalOrders = count("SELECT COUNT(*) AS n FROM orders");
  const pendingOrders = count("SELECT COUNT(*) AS n FROM orders WHERE status = 'pending'");
  const completedOrders = count("SELECT COUNT(*) AS n FROM orders WHERE status IN ('completed','delivered')");
  const revenue = (db.prepare("SELECT COALESCE(SUM(subtotal),0) AS n FROM orders WHERE status IN ('completed','delivered')").get() as { n: number }).n;
  const categories = count("SELECT COUNT(*) AS n FROM categories");
  const subscribers = count("SELECT COUNT(*) AS n FROM newsletter");
  return { totalProducts, totalOrders, pendingOrders, completedOrders, revenue, categories, subscribers };
}
