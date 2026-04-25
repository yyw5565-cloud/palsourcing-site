import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase-client";
import type { Product } from "@/lib/types";

/**
 * POST /api/seed
 * Call once after setting up Supabase to populate the products table
 * from data/products.json seed data.
 *
 * Usage: POST /api/seed
 * Body: { "projectUrl": "YOUR_SUPABASE_URL", "anonKey": "YOUR_ANON_KEY" }
 */
export async function POST() {
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY env vars first." },
      { status: 400 }
    );
  }

  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const seedData: Product[] = require("../../../../data/products.json");

    let imported = 0;
    let skipped = 0;

    for (const product of seedData) {
      // Check if product already exists
      const { data: existing } = await supabase
        .from("products")
        .select("id")
        .eq("id", product.id)
        .maybeSingle();

      if (existing) {
        skipped++;
        continue;
      }

      const { error } = await supabase.from("products").insert({
        id: product.id,
        category: product.category,
        title: product.title,
        spec: product.spec,
        supplier: product.supplier,
        market_price: product.marketPrice,
        pal_price: product.palPrice,
        moq: product.moq,
        discount: product.discount,
        badge: product.badge,
        image: product.image,
        bg: product.bg,
        industries: product.industries,
        tags: product.tags,
        stock: product.stock,
        enabled: product.enabled,
        created_at: product.createdAt,
        updated_at: product.updatedAt,
      });

      if (error) {
        console.error(`Failed to insert product ${product.id}:`, error.message);
      } else {
        imported++;
      }
    }

    return NextResponse.json({
      ok: true,
      imported,
      skipped,
      total: seedData.length,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
