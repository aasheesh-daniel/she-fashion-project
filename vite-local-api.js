import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { INITIAL_COLLECTION } from './src/data/initialCollection.js';

const DB_DIR = path.resolve(process.cwd(), 'data');
const DB_FILE = path.join(DB_DIR, 'db.json');

const ADMIN_USER = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASS = process.env.ADMIN_PASSWORD || 'local-dev-password';
const ADMIN_SECRET = process.env.ADMIN_SECRET || 'she-fashion-local-secret-key-2026';
const MAX_LOGIN_ATTEMPTS = 10;
const LOCKOUT_WINDOW_MS = 30 * 60 * 1000;

function ensureDb() {
  if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) {
    const initial = {
      seeded: true,
      items: INITIAL_COLLECTION.map((item, idx) => ({
        ...item,
        price: '',
        sort_order: idx + 1,
        created_at: new Date().toISOString()
      })),
      enquiries: [],
      loginAttempts: {}
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf-8');
  }
  const parsed = JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
  if (!parsed.loginAttempts) parsed.loginAttempts = {};

  // Same one-time name/description correction as the live Cloudflare backend
  // (see renamed_v3 in functions/api/[[route]].js) — only touches the 9
  // original ids, runs once, never overwrites an admin's own later edits.
  if (!parsed.renamedV3) {
    const byId = Object.fromEntries(INITIAL_COLLECTION.map((item) => [item.id, item]));
    parsed.items = (parsed.items || []).map((existing) => {
      const fresh = byId[existing.id];
      return fresh
        ? { ...existing, title: fresh.title, caption: fresh.caption, category: fresh.category }
        : existing;
    });
    parsed.renamedV3 = true;
    saveDb(parsed);
  }
  return parsed;
}

function saveDb(db) {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
}

function signToken(username, remember = true) {
  const ttlMs = remember ? 1000 * 60 * 60 * 24 * 30 : 1000 * 60 * 60 * 24;
  const payload = Buffer.from(JSON.stringify({ u: username, exp: Date.now() + ttlMs })).toString('base64url');
  const sig = crypto.createHmac('sha256', ADMIN_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(authHeader) {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const [payload, sig] = authHeader.slice(7).trim().split('.');
  if (!payload || !sig) return null;
  const expected = crypto.createHmac('sha256', ADMIN_SECRET).update(payload).digest('base64url');
  if (sig !== expected) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8'));
    return parsed.exp && parsed.exp > Date.now() ? parsed : null;
  } catch {
    return null;
  }
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 16 * 1024 * 1024) reject(new Error('Payload too large'));
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try { resolve(JSON.parse(raw)); } catch { reject(new Error('Invalid JSON')); }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

export function localApiPlugin() {
  return {
    name: 'she-fashion-local-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url || !req.url.startsWith('/api/')) return next();
        const urlObj = new URL(req.url, 'http://localhost');
        const route = urlObj.pathname.replace(/^\/api\/?/, '');
        const method = (req.method || 'GET').toUpperCase();
        const ip = req.socket?.remoteAddress || 'localhost';

        try {
          if (route === 'health' && method === 'GET') {
            return sendJson(res, 200, { status: 'ok', mode: 'local-dev-json' });
          }

          if (route === 'auth/login' && method === 'POST') {
            const db = ensureDb();
            const now = Date.now();
            const rec = db.loginAttempts[ip];
            if (rec && rec.lockedUntil && rec.lockedUntil > now) {
              const mins = Math.max(1, Math.ceil((rec.lockedUntil - now) / 60000));
              return sendJson(res, 429, {
                error: `Maximum 10 password attempts reached. Account temporarily locked for ${mins} minute(s).`,
                attemptsRemaining: 0,
                retryAfterMinutes: mins
              });
            }

            const body = await readJsonBody(req);
            if (body.username === ADMIN_USER && body.password === ADMIN_PASS) {
              delete db.loginAttempts[ip];
              saveDb(db);
              return sendJson(res, 200, {
                ok: true,
                token: signToken(body.username, body.remember !== false),
                username: body.username
              });
            }

            const expired = !rec || now - rec.firstAttemptAt > LOCKOUT_WINDOW_MS;
            const attempts = expired ? 1 : rec.attempts + 1;
            const firstAttemptAt = expired ? now : rec.firstAttemptAt;
            const lockedUntil = attempts >= MAX_LOGIN_ATTEMPTS ? now + LOCKOUT_WINDOW_MS : 0;
            db.loginAttempts[ip] = { attempts, firstAttemptAt, lockedUntil };
            saveDb(db);

            if (lockedUntil > 0) {
              return sendJson(res, 429, {
                error: 'Maximum 10 password attempts reached. Login locked for 30 minutes for security.',
                attemptsRemaining: 0,
                retryAfterMinutes: 30
              });
            }

            const remaining = MAX_LOGIN_ATTEMPTS - attempts;
            return sendJson(res, 401, {
              error: `Invalid admin username or password. ${remaining} of ${MAX_LOGIN_ATTEMPTS} attempts remaining.`,
              attemptsRemaining: remaining
            });
          }

          if (route === 'auth/verify' && method === 'GET') {
            const user = verifyToken(req.headers.authorization);
            return user
              ? sendJson(res, 200, { valid: true, username: user.u, mode: 'local-dev-json' })
              : sendJson(res, 401, { valid: false });
          }

          if (route === 'collection' && method === 'GET') {
            const db = ensureDb();
            return sendJson(res, 200, {
              items: db.items.map((it) => ({ ...it, price: '' })),
              mode: 'local-dev-json'
            });
          }

          if (route === 'collection' && method === 'POST') {
            if (!verifyToken(req.headers.authorization)) return sendJson(res, 401, { error: 'Unauthorized' });
            const body = await readJsonBody(req);
            if (!body.title || !body.image) return sendJson(res, 400, { error: 'Title and image are required' });
            const db = ensureDb();
            const newItem = {
              id: `sf-${Date.now()}`,
              title: String(body.title).trim(),
              caption: String(body.caption || '').trim(),
              category: String(body.category || 'Festive Suits').trim(),
              mood: String(body.mood || 'Signature Couture').trim(),
              fabric: String(body.fabric || 'Rich Silk & Zari Couture').trim(),
              price: '',
              accent: String(body.accent || '#8B0D1D').trim(),
              colors: Array.isArray(body.colors) && body.colors.length ? body.colors : ['#8B0D1D', '#C9973E', '#FAF5EE'],
              image: String(body.image),
              featured: Boolean(body.featured),
              bridal: Boolean(body.bridal),
              sort_order: 0,
              created_at: new Date().toISOString()
            };
            db.items.unshift(newItem);
            saveDb(db);
            return sendJson(res, 201, { item: newItem });
          }

          if (route.startsWith('collection/') && (method === 'PUT' || method === 'DELETE')) {
            if (!verifyToken(req.headers.authorization)) return sendJson(res, 401, { error: 'Unauthorized' });
            const id = decodeURIComponent(route.slice('collection/'.length));
            const db = ensureDb();
            const idx = db.items.findIndex((i) => i.id === id);
            if (idx === -1) return sendJson(res, 404, { error: 'Item not found' });
            if (method === 'DELETE') {
              db.items.splice(idx, 1);
              saveDb(db);
              return sendJson(res, 200, { deleted: true, id });
            }
            const body = await readJsonBody(req);
            db.items[idx] = { ...db.items[idx], ...body, price: '', id };
            saveDb(db);
            return sendJson(res, 200, { item: db.items[idx] });
          }

          if (route === 'enquiries' && method === 'POST') {
            const body = await readJsonBody(req);
            const db = ensureDb();
            const entry = { id: `enq-${Date.now()}`, ...body, created_at: new Date().toISOString() };
            db.enquiries.unshift(entry);
            saveDb(db);
            return sendJson(res, 201, { ok: true, enquiry: entry });
          }

          if (route === 'enquiries' && method === 'GET') {
            if (!verifyToken(req.headers.authorization)) return sendJson(res, 401, { error: 'Unauthorized' });
            const db = ensureDb();
            return sendJson(res, 200, { enquiries: db.enquiries || [] });
          }

          return sendJson(res, 404, { error: 'Not found' });
        } catch (err) {
          return sendJson(res, 500, { error: err.message || 'Internal error' });
        }
      });
    }
  };
}
