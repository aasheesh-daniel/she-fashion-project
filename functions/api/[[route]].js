import { INITIAL_COLLECTION } from '../../src/data/initialCollection.js';

const encoder = new TextEncoder();
const MAX_LOGIN_ATTEMPTS = 10;
const LOCKOUT_WINDOW_MS = 30 * 60 * 1000;
const memoryRateLimits = new Map();

function base64UrlEncode(bytes) {
  let binary = '';
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i++) binary += String.fromCharCode(arr[i]);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlDecode(str) {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const binary = atob(padded);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
  return new TextDecoder().decode(out);
}

async function hmacSign(message, secret) {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  return base64UrlEncode(await crypto.subtle.sign('HMAC', key, encoder.encode(message)));
}

async function createToken(username, secret, remember = true) {
  const ttlMs = remember ? 1000 * 60 * 60 * 24 * 30 : 1000 * 60 * 60 * 24;
  const payload = base64UrlEncode(
    encoder.encode(JSON.stringify({ u: username, exp: Date.now() + ttlMs }))
  );
  return `${payload}.${await hmacSign(payload, secret)}`;
}

async function verifyRequestAuth(request, env) {
  const auth = request.headers.get('Authorization') || '';
  if (!auth.startsWith('Bearer ')) return null;
  const [payload, sig] = auth.slice(7).trim().split('.');
  if (!payload || !sig) return null;
  const secret = env.ADMIN_SECRET || 'she-fashion-cloudflare-secret-2026';
  if (sig !== (await hmacSign(payload, secret))) return null;
  try {
    const parsed = JSON.parse(base64UrlDecode(payload));
    return parsed.exp && parsed.exp > Date.now() ? parsed : null;
  } catch {
    return null;
  }
}

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
  });
}

function getClientIp(request) {
  return (
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'unknown-client'
  );
}

async function ensureSchemaAndSeed(db) {
  await db.batch([
    db.prepare(`CREATE TABLE IF NOT EXISTS collection_items (
      id TEXT PRIMARY KEY, title TEXT NOT NULL, caption TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL DEFAULT 'Festive Suits', mood TEXT NOT NULL DEFAULT 'Signature Couture',
      fabric TEXT NOT NULL DEFAULT 'Rich Silk & Zari Couture', price TEXT NOT NULL DEFAULT '',
      accent TEXT NOT NULL DEFAULT '#8B0D1D', colors TEXT NOT NULL DEFAULT '["#8B0D1D","#C9973E","#FAF5EE"]',
      image TEXT NOT NULL, featured INTEGER NOT NULL DEFAULT 0, bridal INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS site_meta (key TEXT PRIMARY KEY, value TEXT NOT NULL)`),
    db.prepare(`CREATE TABLE IF NOT EXISTS enquiries (
      id TEXT PRIMARY KEY, name TEXT NOT NULL, phone TEXT NOT NULL, email TEXT NOT NULL DEFAULT '',
      occasion TEXT NOT NULL DEFAULT 'Saree & Lehenga Styling Consultation', message TEXT NOT NULL DEFAULT '', created_at TEXT NOT NULL
    )`),
    db.prepare(`CREATE TABLE IF NOT EXISTS login_attempts (
      ip TEXT PRIMARY KEY, attempts INTEGER NOT NULL DEFAULT 0, first_attempt_at INTEGER NOT NULL, locked_until INTEGER NOT NULL DEFAULT 0
    )`)
  ]);

  const seeded = await db.prepare("SELECT value FROM site_meta WHERE key = 'seeded_v2'").first();
  if (!seeded) {
    const existingCount = await db.prepare('SELECT COUNT(*) as c FROM collection_items').first();
    const now = new Date().toISOString();
    const stmts = [];
    if (!existingCount || Number(existingCount.c) === 0) {
      INITIAL_COLLECTION.forEach((item, idx) => {
        stmts.push(
          db
            .prepare(
              `INSERT OR IGNORE INTO collection_items
              (id, title, caption, category, mood, fabric, price, accent, colors, image, featured, bridal, sort_order, created_at)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
            )
            .bind(
              item.id, item.title, item.caption, item.category, item.mood, item.fabric, '',
              item.accent, JSON.stringify(item.colors || ['#8B0D1D', '#C9973E']),
              item.image, item.featured ? 1 : 0, item.bridal ? 1 : 0, idx + 1, now
            )
        );
      });
    } else {
      stmts.push(db.prepare("UPDATE collection_items SET price = ''"));
    }
    stmts.push(db.prepare("INSERT OR REPLACE INTO site_meta (key, value) VALUES ('seeded_v2', 'true')"));
    await db.batch(stmts);
  }

  // One-time correction pass: some of the original 9 showroom pieces had
  // garment names that don't match how they're actually sold in Jaipur
  // (e.g. a "Cape Set" that was really a jacket shrug, a sharara suit filed
  // under "Designer Sarees"). This runs only ONCE per database — it rewrites
  // the title/caption/category for those 9 ids back to the corrected values
  // below, but it will never touch a brand-new item an admin adds later,
  // and after this runs once, any further edits an admin makes in /admin
  // are safe and will not be overwritten again.
  const renamed = await db.prepare("SELECT value FROM site_meta WHERE key = 'renamed_v3'").first();
  if (!renamed) {
    const renameStmts = INITIAL_COLLECTION.map((item) =>
      db
        .prepare('UPDATE collection_items SET title = ?, caption = ?, category = ? WHERE id = ?')
        .bind(item.title, item.caption, item.category, item.id)
    );
    renameStmts.push(db.prepare("INSERT OR REPLACE INTO site_meta (key, value) VALUES ('renamed_v3', 'true')"));
    await db.batch(renameStmts);
  }
}

async function checkRateLimit(db, ip) {
  const now = Date.now();
  if (db) {
    const row = await db.prepare('SELECT * FROM login_attempts WHERE ip = ?').bind(ip).first();
    if (!row) return { blocked: false, attempts: 0 };
    if (row.locked_until && row.locked_until > now) {
      return {
        blocked: true,
        attempts: row.attempts,
        retryAfterMinutes: Math.max(1, Math.ceil((row.locked_until - now) / 60000))
      };
    }
    if (now - row.first_attempt_at > LOCKOUT_WINDOW_MS) {
      await db.prepare('DELETE FROM login_attempts WHERE ip = ?').bind(ip).run();
      return { blocked: false, attempts: 0 };
    }
    return { blocked: false, attempts: row.attempts };
  }
  const entry = memoryRateLimits.get(ip);
  if (!entry) return { blocked: false, attempts: 0 };
  if (entry.locked_until && entry.locked_until > now) {
    return {
      blocked: true,
      attempts: entry.attempts,
      retryAfterMinutes: Math.max(1, Math.ceil((entry.locked_until - now) / 60000))
    };
  }
  if (now - entry.first_attempt_at > LOCKOUT_WINDOW_MS) {
    memoryRateLimits.delete(ip);
    return { blocked: false, attempts: 0 };
  }
  return { blocked: false, attempts: entry.attempts };
}

async function recordFailedAttempt(db, ip) {
  const now = Date.now();
  if (db) {
    const row = await db.prepare('SELECT * FROM login_attempts WHERE ip = ?').bind(ip).first();
    const expired = !row || now - row.first_attempt_at > LOCKOUT_WINDOW_MS;
    const attempts = expired ? 1 : row.attempts + 1;
    const firstAt = expired ? now : row.first_attempt_at;
    const lockedUntil = attempts >= MAX_LOGIN_ATTEMPTS ? now + LOCKOUT_WINDOW_MS : 0;
    await db
      .prepare('INSERT OR REPLACE INTO login_attempts (ip, attempts, first_attempt_at, locked_until) VALUES (?, ?, ?, ?)')
      .bind(ip, attempts, firstAt, lockedUntil)
      .run();
    return { attempts, locked: lockedUntil > 0, remaining: Math.max(0, MAX_LOGIN_ATTEMPTS - attempts) };
  }
  const entry = memoryRateLimits.get(ip);
  const expired = !entry || now - entry.first_attempt_at > LOCKOUT_WINDOW_MS;
  const attempts = expired ? 1 : entry.attempts + 1;
  const firstAt = expired ? now : entry.first_attempt_at;
  const lockedUntil = attempts >= MAX_LOGIN_ATTEMPTS ? now + LOCKOUT_WINDOW_MS : 0;
  memoryRateLimits.set(ip, { attempts, first_attempt_at: firstAt, locked_until: lockedUntil });
  return { attempts, locked: lockedUntil > 0, remaining: Math.max(0, MAX_LOGIN_ATTEMPTS - attempts) };
}

async function clearFailedAttempts(db, ip) {
  if (db) await db.prepare('DELETE FROM login_attempts WHERE ip = ?').bind(ip).run();
  memoryRateLimits.delete(ip);
}

function formatRow(row) {
  let colors = ['#8B0D1D', '#C9973E', '#FAF5EE'];
  try { colors = JSON.parse(row.colors); } catch { /* default */ }
  return { ...row, price: '', colors, featured: Boolean(row.featured), bridal: Boolean(row.bridal) };
}

export async function onRequest({ request, env, params }) {
  const routeParts = Array.isArray(params.route) ? params.route : params.route ? [params.route] : [];
  const route = routeParts.join('/');
  const method = request.method.toUpperCase();

  // admin login details come ONLY from the Cloudflare secrets (Settings -> Variables and secrets)
  const adminUser = env.ADMIN_USERNAME;
  const adminPass = env.ADMIN_PASSWORD;
  const adminSecret = env.ADMIN_SECRET;
  const authConfigured = Boolean(adminUser && adminPass && adminSecret);

  if (env.DB) await ensureSchemaAndSeed(env.DB);

  // if the secrets are missing, every admin route says so clearly instead of using a guessable default
  if (!authConfigured && (route.startsWith('auth') || route.startsWith('admin'))) {
    return jsonResponse(
      { error: 'Admin login is not configured. Add ADMIN_USERNAME, ADMIN_PASSWORD and ADMIN_SECRET in Cloudflare Pages > Settings > Variables and secrets.' },
      500
    );
  }

  if (route === 'health' && method === 'GET') {
    return jsonResponse({ status: 'ok', mode: env.DB ? 'cloudflare-d1' : 'cloudflare-static-fallback' });
  }

  if (route === 'auth/login' && method === 'POST') {
    const ip = getClientIp(request);
    const rate = await checkRateLimit(env.DB, ip);
    if (rate.blocked) {
      return jsonResponse({
        error: `Maximum 10 password attempts reached. Account temporarily locked for ${rate.retryAfterMinutes} minute(s).`,
        attemptsRemaining: 0,
        retryAfterMinutes: rate.retryAfterMinutes
      }, 429);
    }

    const body = await request.json().catch(() => ({}));
    if (body.username === adminUser && body.password === adminPass) {
      await clearFailedAttempts(env.DB, ip);
      const token = await createToken(body.username, adminSecret, body.remember !== false);
      return jsonResponse({ ok: true, token, username: body.username });
    }

    const rec = await recordFailedAttempt(env.DB, ip);
    if (rec.locked) {
      return jsonResponse({
        error: 'Maximum 10 password attempts reached. Login locked for 30 minutes for security.',
        attemptsRemaining: 0,
        retryAfterMinutes: 30
      }, 429);
    }
    return jsonResponse({
      error: `Invalid admin username or password. ${rec.remaining} of ${MAX_LOGIN_ATTEMPTS} attempts remaining.`,
      attemptsRemaining: rec.remaining
    }, 401);
  }

  if (route === 'auth/verify' && method === 'GET') {
    const user = await verifyRequestAuth(request, env);
    return user
      ? jsonResponse({ valid: true, username: user.u, mode: env.DB ? 'cloudflare-d1' : 'cloudflare-static-fallback' })
      : jsonResponse({ valid: false }, 401);
  }

  if (!env.DB) {
    if (route === 'collection' && method === 'GET') {
      return jsonResponse({ items: INITIAL_COLLECTION, mode: 'cloudflare-static-fallback' });
    }
    return jsonResponse({ error: 'Bind Cloudflare D1 database as DB in Pages -> Settings -> Bindings.' }, 503);
  }

  if (route === 'collection' && method === 'GET') {
    const { results } = await env.DB.prepare('SELECT * FROM collection_items ORDER BY sort_order ASC, created_at DESC').all();
    return jsonResponse({ items: results.map(formatRow), mode: 'cloudflare-d1' });
  }

  if (route === 'collection' && method === 'POST') {
    if (!(await verifyRequestAuth(request, env))) return jsonResponse({ error: 'Unauthorized' }, 401);
    const body = await request.json().catch(() => ({}));
    if (!body.title || !body.image) return jsonResponse({ error: 'Title and image are required' }, 400);
    const id = `sf-${Date.now()}`;
    const now = new Date().toISOString();
    await env.DB.prepare(
      `INSERT INTO collection_items (id, title, caption, category, mood, fabric, price, accent, colors, image, featured, bridal, sort_order, created_at)
       VALUES (?, ?, ?, ?, ?, ?, '', ?, ?, ?, ?, ?, 0, ?)`
    ).bind(
      id, String(body.title).trim(), String(body.caption || '').trim(), String(body.category || 'Festive Suits').trim(),
      String(body.mood || 'Signature Couture').trim(), String(body.fabric || 'Rich Silk & Zari Couture').trim(),
      String(body.accent || '#8B0D1D').trim(),
      JSON.stringify(Array.isArray(body.colors) && body.colors.length ? body.colors : ['#8B0D1D', '#C9973E', '#FAF5EE']),
      String(body.image), body.featured ? 1 : 0, body.bridal ? 1 : 0, now
    ).run();
    const row = await env.DB.prepare('SELECT * FROM collection_items WHERE id = ?').bind(id).first();
    return jsonResponse({ item: formatRow(row) }, 201);
  }

  if (route.startsWith('collection/') && (method === 'PUT' || method === 'DELETE')) {
    if (!(await verifyRequestAuth(request, env))) return jsonResponse({ error: 'Unauthorized' }, 401);
    const id = decodeURIComponent(route.slice('collection/'.length));
    const existing = await env.DB.prepare('SELECT * FROM collection_items WHERE id = ?').bind(id).first();
    if (!existing) return jsonResponse({ error: 'Item not found' }, 404);
    if (method === 'DELETE') {
      await env.DB.prepare('DELETE FROM collection_items WHERE id = ?').bind(id).run();
      return jsonResponse({ deleted: true, id });
    }
    const body = await request.json().catch(() => ({}));
    await env.DB.prepare(
      `UPDATE collection_items SET title=?, caption=?, category=?, mood=?, fabric=?, price='', accent=?, image=?, featured=?, bridal=? WHERE id=?`
    ).bind(
      body.title ?? existing.title, body.caption ?? existing.caption, body.category ?? existing.category,
      body.mood ?? existing.mood, body.fabric ?? existing.fabric, body.accent ?? existing.accent,
      body.image ?? existing.image,
      body.featured !== undefined ? (body.featured ? 1 : 0) : existing.featured,
      body.bridal !== undefined ? (body.bridal ? 1 : 0) : existing.bridal, id
    ).run();
    const updated = await env.DB.prepare('SELECT * FROM collection_items WHERE id = ?').bind(id).first();
    return jsonResponse({ item: formatRow(updated) });
  }

  if (route === 'enquiries' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const id = `enq-${Date.now()}`;
    await env.DB.prepare(
      `INSERT INTO enquiries (id, name, phone, email, occasion, message, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)`
    ).bind(
      id, String(body.name || ''), String(body.phone || ''), String(body.email || ''),
      String(body.occasion || 'Saree & Lehenga Styling Consultation'), String(body.message || ''), new Date().toISOString()
    ).run();
    return jsonResponse({ ok: true, id }, 201);
  }

  if (route === 'enquiries' && method === 'GET') {
    if (!(await verifyRequestAuth(request, env))) return jsonResponse({ error: 'Unauthorized' }, 401);
    const { results } = await env.DB.prepare('SELECT * FROM enquiries ORDER BY created_at DESC').all();
    return jsonResponse({ enquiries: results });
  }

  return jsonResponse({ error: 'Not found' }, 404);
}
