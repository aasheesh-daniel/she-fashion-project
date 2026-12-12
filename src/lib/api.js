import { INITIAL_COLLECTION } from '../data/initialCollection';

const TOKEN_KEY = 'she_fashion_admin_token';
const USER_KEY = 'she_fashion_admin_user';
const REMEMBER_KEY = 'she_fashion_remember_device';

export function getStoredToken() {
  try {
    return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

export function getStoredUsername() {
  try {
    return localStorage.getItem(USER_KEY) || 'admin';
  } catch {
    return 'admin';
  }
}

export function getRememberPreference() {
  try {
    const val = localStorage.getItem(REMEMBER_KEY);
    return val === null ? true : val === 'true';
  } catch {
    return true;
  }
}

export function setStoredToken(token, remember = true, username = '') {
  try {
    if (!token) {
      localStorage.removeItem(TOKEN_KEY);
      sessionStorage.removeItem(TOKEN_KEY);
      return;
    }
    localStorage.setItem(REMEMBER_KEY, String(Boolean(remember)));
    if (username) localStorage.setItem(USER_KEY, username);
    if (remember) {
      localStorage.setItem(TOKEN_KEY, token);
      sessionStorage.removeItem(TOKEN_KEY);
    } else {
      sessionStorage.setItem(TOKEN_KEY, token);
      localStorage.removeItem(TOKEN_KEY);
    }
  } catch {
    /* ignore storage quota errors */
  }
}

export async function fetchCollection() {
  try {
    const res = await fetch('/api/collection', { cache: 'no-store' });
    if (!res.ok) throw new Error('API unavailable');
    const data = await res.json();
    if (Array.isArray(data.items)) return { items: data.items, mode: data.mode || 'live' };
  } catch {
    /* fallback */
  }
  return { items: INITIAL_COLLECTION, mode: 'static-fallback' };
}

export async function adminLogin(username, password, remember = true) {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password, remember })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || 'Login failed');
    err.status = res.status;
    err.attemptsRemaining = data.attemptsRemaining;
    err.retryAfterMinutes = data.retryAfterMinutes;
    err.locked = res.status === 429;
    throw err;
  }
  setStoredToken(data.token, remember, data.username || username);

  // Trigger native browser / mobile phone password manager save when supported
  if (remember && typeof window !== 'undefined' && window.PasswordCredential && navigator.credentials?.store) {
    try {
      const cred = new window.PasswordCredential({
        id: username,
        password,
        name: 'She Fashion Admin'
      });
      await navigator.credentials.store(cred);
    } catch {
      /* native form autofill handles saving automatically */
    }
  }

  return data;
}

export async function verifyAdminSession() {
  const token = getStoredToken();
  if (!token) return { valid: false };
  try {
    const res = await fetch('/api/auth/verify', {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store'
    });
    if (!res.ok) {
      setStoredToken('');
      return { valid: false };
    }
    return await res.json();
  } catch {
    return { valid: false };
  }
}

export async function createCollectionItem(payload) {
  const res = await fetch('/api/collection', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getStoredToken()}` },
    body: JSON.stringify(payload)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Could not add item');
  return data.item;
}

export async function updateCollectionItem(id, payload) {
  const res = await fetch(`/api/collection/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getStoredToken()}` },
    body: JSON.stringify(payload)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Could not update item');
  return data.item;
}

export async function deleteCollectionItem(id) {
  const res = await fetch(`/api/collection/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${getStoredToken()}` }
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Could not delete item');
  return data;
}

export async function submitEnquiry(payload) {
  try {
    const res = await fetch('/api/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) return await res.json();
  } catch {
    /* fallback */
  }
  return { ok: true };
}

export async function fetchEnquiries() {
  const res = await fetch('/api/enquiries', {
    headers: { Authorization: `Bearer ${getStoredToken()}` },
    cache: 'no-store'
  });
  if (!res.ok) return [];
  const data = await res.json().catch(() => ({}));
  return data.enquiries || [];
}

export function compressImageFile(file, maxDimension = 1200, quality = 0.8, maxBytes = 350 * 1024) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        // 1) shrink the photo so its longest side is at most maxDimension pixels
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          const ratio = Math.min(maxDimension / width, maxDimension / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        // 2) draw it on a canvas and save as JPEG, lowering quality (then size) until it is under ~350 KB
        let result = '';
        for (let attempt = 0; attempt < 6; attempt++) {
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, width, height);
          for (const q of [quality, quality - 0.08, quality - 0.16, quality - 0.24]) {
            result = canvas.toDataURL('image/jpeg', Math.max(q, 0.4));
            // base64 text is about 4/3 bigger than the real file size
            if ((result.length * 3) / 4 <= maxBytes) return resolve(result);
          }
          width = Math.round(width * 0.85);
          height = Math.round(height * 0.85);
        }
        resolve(result);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
