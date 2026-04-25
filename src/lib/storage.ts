import { supabase } from "./supabase-client";
import type { Product, UserProfile } from "./types";

/* ════════════════════════════════════════
   Database layer — Supabase first, fallback to in-memory
   ════════════════════════════════════════ */

// ───── In-memory fallback (when no Supabase env vars) ─────
let memoryProducts: Product[] = [];
let memoryUsers: UserProfile[] = [];

// Load seed data for local dev
try {
  // dynamic import to avoid fs issues on edge runtime
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  memoryProducts = require("../../data/products.json");
} catch {
  // no seed data, that's fine
}

/* ───── Products ───── */

export async function getProducts(): Promise<Product[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("id", { ascending: true });
    if (error) throw new Error(`Supabase error: ${error.message}`);
    return data?.map(mapRowToProduct) ?? [];
  }
  return [...memoryProducts];
}

export async function getProduct(id: number): Promise<Product | undefined> {
  if (supabase) {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .single();
    if (error && error.code !== "PGRST116") throw new Error(`Supabase error: ${error.message}`);
    return data ? mapRowToProduct(data) : undefined;
  }
  return memoryProducts.find((p) => p.id === id);
}

export async function saveProduct(product: Product): Promise<void> {
  if (supabase) {
    const row = mapProductToRow(product);
    const { error } = await supabase.from("products").upsert(row, {
      onConflict: "id",
      ignoreDuplicates: false,
    });
    if (error) throw new Error(`Supabase error: ${error.message}`);
    return;
  }
  const idx = memoryProducts.findIndex((p) => p.id === product.id);
  if (idx >= 0) {
    memoryProducts[idx] = product;
  } else {
    memoryProducts.push(product);
  }
}

export async function deleteProduct(id: number): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) throw new Error(`Supabase error: ${error.message}`);
    return;
  }
  memoryProducts = memoryProducts.filter((p) => p.id !== id);
}

export async function nextProductId(): Promise<number> {
  if (supabase) {
    const { data, error } = await supabase
      .from("products")
      .select("id")
      .order("id", { ascending: false })
      .limit(1);
    if (error) throw new Error(`Supabase error: ${error.message}`);
    return (data?.[0]?.id ?? 0) + 1;
  }
  return memoryProducts.length > 0 ? Math.max(...memoryProducts.map((p) => p.id)) + 1 : 1;
}

/* ───── Users ───── */

export async function getUsers(): Promise<UserProfile[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .order("created_at", { ascending: true });
    if (error) throw new Error(`Supabase error: ${error.message}`);
    return data?.map(mapRowToUser) ?? [];
  }
  return [...memoryUsers];
}

export async function getUserByEmail(email: string): Promise<UserProfile | undefined> {
  if (supabase) {
    const { data, error } = await supabase
      .from("users")
      .select("*")
      .eq("email", email)
      .maybeSingle();
    if (error) throw new Error(`Supabase error: ${error.message}`);
    return data ? mapRowToUser(data) : undefined;
  }
  return memoryUsers.find((u) => u.email === email);
}

export async function saveUser(user: UserProfile): Promise<void> {
  if (supabase) {
    const row = mapUserToRow(user);
    const { error } = await supabase.from("users").upsert(row, {
      onConflict: "email",
      ignoreDuplicates: false,
    });
    if (error) throw new Error(`Supabase error: ${error.message}`);
    // The auto-generated UUID might differ from our client-generated id, so update it
    if (user.id && user.id.startsWith("local-")) {
      const { data } = await supabase
        .from("users")
        .select("id")
        .eq("email", user.email)
        .single();
      if (data) user.id = data.id;
    }
    return;
  }
  const idx = memoryUsers.findIndex((u) => u.id === user.id);
  if (idx >= 0) {
    memoryUsers[idx] = user;
  } else {
    memoryUsers.push(user);
  }
}

/* ───── Mapping helpers ───── */

function mapRowToProduct(row: Record<string, unknown>): Product {
  return {
    id: row.id as number,
    category: row.category as string,
    title: row.title as string,
    spec: (row.spec as string) ?? "",
    supplier: (row.supplier as string) ?? "",
    marketPrice: row.market_price as string,
    palPrice: row.pal_price as string,
    moq: (row.moq as string) ?? "1 pcs",
    discount: (row.discount as string) ?? "",
    badge: (row.badge as string) ?? "新品",
    image: (row.image as string) ?? "📦",
    bg: (row.bg as string) ?? "from-gray-500 to-gray-700",
    industries: (row.industries as string[]) ?? [],
    tags: (row.tags as string[]) ?? [],
    stock: (row.stock as number) ?? 0,
    enabled: (row.enabled as boolean) ?? true,
    createdAt: row.created_at as string,
    updatedAt: row.updated_at as string,
  };
}

function mapProductToRow(p: Product): Record<string, unknown> {
  return {
    id: p.id,
    category: p.category,
    title: p.title,
    spec: p.spec,
    supplier: p.supplier,
    market_price: p.marketPrice,
    pal_price: p.palPrice,
    moq: p.moq,
    discount: p.discount,
    badge: p.badge,
    image: p.image,
    bg: p.bg,
    industries: p.industries,
    tags: p.tags,
    stock: p.stock,
    enabled: p.enabled,
    created_at: p.createdAt,
    updated_at: p.updatedAt,
  };
}

function mapRowToUser(row: Record<string, unknown>): UserProfile {
  return {
    id: row.id as string,
    name: row.name as string,
    email: row.email as string,
    company: (row.company as string) ?? "",
    industry: row.industry as string,
    interests: (row.interests as string[]) ?? [],
    createdAt: row.created_at as string,
  };
}

function mapUserToRow(u: UserProfile): Record<string, unknown> {
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    company: u.company,
    industry: u.industry,
    interests: u.interests,
    created_at: u.createdAt,
  };
}
