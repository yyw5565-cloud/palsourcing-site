-- =============================================================
-- PalSourcing MVP — Supabase Database Setup
-- Run this SQL in Supabase SQL Editor (https://supabase.com)
-- =============================================================

-- ───── Products Table ─────
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  spec TEXT DEFAULT '',
  supplier TEXT DEFAULT '',
  market_price TEXT NOT NULL,
  pal_price TEXT NOT NULL,
  moq TEXT DEFAULT '1 pcs',
  discount TEXT DEFAULT '',
  badge TEXT DEFAULT '新品',
  image TEXT DEFAULT '📦',
  bg TEXT DEFAULT 'from-gray-500 to-gray-700',
  industries TEXT[] DEFAULT '{}',
  tags TEXT[] DEFAULT '{}',
  stock INTEGER DEFAULT 0,
  enabled BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ───── Users Table ─────
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  company TEXT DEFAULT '',
  industry TEXT NOT NULL,
  interests TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ───── Indexes for performance ─────
CREATE INDEX IF NOT EXISTS idx_products_category ON products (category);
CREATE INDEX IF NOT EXISTS idx_products_enabled ON products (enabled);
CREATE INDEX IF NOT EXISTS idx_users_email ON users (email);

-- ───── Row Level Security (open for MVP, secure later) ─────
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Allow public read/write for MVP (add auth later)
DROP POLICY IF EXISTS "Public read products" ON products;
CREATE POLICY "Public read products" ON products FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public write products" ON products;
CREATE POLICY "Public write products" ON products FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Public update products" ON products;
CREATE POLICY "Public update products" ON products FOR UPDATE USING (true);

DROP POLICY IF EXISTS "Public delete products" ON products;
CREATE POLICY "Public delete products" ON products FOR DELETE USING (true);

DROP POLICY IF EXISTS "Public read users" ON users;
CREATE POLICY "Public read users" ON users FOR SELECT USING (true);

DROP POLICY IF EXISTS "Public write users" ON users;
CREATE POLICY "Public write users" ON users FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Public update users" ON users;
CREATE POLICY "Public update users" ON users FOR UPDATE USING (true);
