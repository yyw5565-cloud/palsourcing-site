import { NextRequest, NextResponse } from "next/server";
import { getProducts, saveProduct, nextProductId } from "@/lib/storage";
import type { Product } from "@/lib/types";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const industry = searchParams.get("industry");
  const category = searchParams.get("category");
  const search = searchParams.get("search");

  let products = (await getProducts()).filter((p) => p.enabled);

  if (industry && industry !== "all") {
    products = products.filter(
      (p) =>
        p.industries.includes(industry) ||
        p.tags.some((t) => t.toLowerCase().includes(industry.toLowerCase()))
    );
  }

  if (category && category !== "all") {
    products = products.filter((p) => p.category === category);
  }

  if (search) {
    const q = search.toLowerCase();
    products = products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.spec.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  return NextResponse.json({ products });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const now = new Date().toISOString();
    const product: Product = {
      id: await nextProductId(),
      category: body.category,
      title: body.title,
      spec: body.spec || "",
      supplier: body.supplier || "",
      marketPrice: body.marketPrice,
      palPrice: body.palPrice,
      moq: body.moq || "1 pcs",
      discount: body.discount || "",
      badge: body.badge || "新品",
      image: body.image || "📦",
      bg: body.bg || "from-gray-500 to-gray-700",
      industries: body.industries || [],
      tags: body.tags || [],
      stock: body.stock ?? 0,
      enabled: body.enabled ?? true,
      createdAt: now,
      updatedAt: now,
    };
    await saveProduct(product);
    return NextResponse.json({ product }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
