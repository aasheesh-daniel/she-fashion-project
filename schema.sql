CREATE TABLE IF NOT EXISTS collection_items (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  caption TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Festive Suits',
  mood TEXT NOT NULL DEFAULT 'Signature Couture',
  fabric TEXT NOT NULL DEFAULT 'Rich Silk & Zari Couture',
  price TEXT NOT NULL DEFAULT '',
  accent TEXT NOT NULL DEFAULT '#8B0D1D',
  colors TEXT NOT NULL DEFAULT '["#8B0D1D","#C9973E","#FAF5EE"]',
  image TEXT NOT NULL,
  featured INTEGER NOT NULL DEFAULT 0,
  bridal INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS site_meta (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS enquiries (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL DEFAULT '',
  occasion TEXT NOT NULL DEFAULT 'Saree & Lehenga Styling Consultation',
  message TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS login_attempts (
  ip TEXT PRIMARY KEY,
  attempts INTEGER NOT NULL DEFAULT 0,
  first_attempt_at INTEGER NOT NULL,
  locked_until INTEGER NOT NULL DEFAULT 0
);
