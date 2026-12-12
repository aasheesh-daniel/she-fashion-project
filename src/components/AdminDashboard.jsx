import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  LogOut,
  Plus,
  Trash2,
  Pencil,
  Upload,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Image as ImageIcon,
  Inbox,
  Database,
  Lock,
  Smartphone,
  X
} from 'lucide-react';
import { LotusSvg } from './BrandMark';
import { CATEGORIES } from '../data/initialCollection';
import {
  adminLogin,
  verifyAdminSession,
  setStoredToken,
  getStoredUsername,
  getRememberPreference,
  createCollectionItem,
  updateCollectionItem,
  deleteCollectionItem,
  fetchEnquiries,
  compressImageFile
} from '../lib/api';

const EMPTY_FORM = {
  title: '',
  caption: '',
  category: 'Bridal Lehengas',
  mood: 'Royal Couture',
  fabric: 'Pure Silk & Zari Couture',
  accent: '#8B0D1D',
  image: '',
  featured: true,
  bridal: false
};

export default function AdminDashboard({ items = [], apiMode = '', onRefresh }) {
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState(() => getStoredUsername());
  const [password, setPassword] = useState('');
  const [rememberDevice, setRememberDevice] = useState(() => getRememberPreference());
  const [authError, setAuthError] = useState('');
  const [attemptsLeft, setAttemptsLeft] = useState(10);
  const [isLocked, setIsLocked] = useState(false);
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState('collection');
  const [enquiries, setEnquiries] = useState([]);

  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploadingImg, setUploadingImg] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    let active = true;
    verifyAdminSession().then((res) => {
      if (!active) return;
      if (res.valid) {
        setAuthenticated(true);
        fetchEnquiries().then((list) => active && setEnquiries(list));
      }
      setCheckingAuth(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const showToast = (type, text) => {
    setFeedback({ type, text });
    setTimeout(() => setFeedback(null), 4500);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (isLocked) return;
    setAuthError('');
    setLoggingIn(true);
    try {
      await adminLogin(username.trim(), password, rememberDevice);
      setAuthenticated(true);
      setPassword('');
      setAttemptsLeft(10);
      setIsLocked(false);
      const list = await fetchEnquiries();
      setEnquiries(list);
    } catch (err) {
      setAuthError(err.message || 'Invalid credentials');
      if (typeof err.attemptsRemaining === 'number') setAttemptsLeft(err.attemptsRemaining);
      if (err.locked) setIsLocked(true);
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    setStoredToken('');
    setAuthenticated(false);
    setPassword('');
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImg(true);
    try {
      const compressed = await compressImageFile(file, 1440, 0.9);
      setForm((prev) => ({ ...prev, image: compressed }));
      showToast('ok', 'HD photo uploaded & optimized cleanly for fast live display.');
    } catch (err) {
      showToast('err', err.message || 'Could not process image file.');
    } finally {
      setUploadingImg(false);
      e.target.value = '';
    }
  };

  const handleSaveItem = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.image.trim()) {
      showToast('err', 'Please provide both an outfit title and an HD photo.');
      return;
    }

    setSaving(true);
    try {
      if (editingId) {
        await updateCollectionItem(editingId, form);
        showToast('ok', `"${form.title}" updated live on She Fashion!`);
      } else {
        await createCollectionItem(form);
        showToast('ok', `"${form.title}" published live to Our Collection!`);
      }
      setForm(EMPTY_FORM);
      setEditingId(null);
      await onRefresh();
    } catch (err) {
      showToast('err', err.message || 'Failed to save outfit.');
    } finally {
      setSaving(false);
    }
  };

  const handleEditClick = (item) => {
    setEditingId(item.id);
    setForm({
      title: item.title || '',
      caption: item.caption || '',
      category: item.category || 'Bridal Lehengas',
      mood: item.mood || 'Royal Couture',
      fabric: item.fabric || '',
      accent: item.accent || '#8B0D1D',
      image: item.image || '',
      featured: Boolean(item.featured),
      bridal: Boolean(item.bridal)
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Remove "${item.title}" permanently from the live She Fashion website?`)) return;
    try {
      await deleteCollectionItem(item.id);
      if (editingId === item.id) {
        setEditingId(null);
        setForm(EMPTY_FORM);
      }
      await onRefresh();
      showToast('ok', `"${item.title}" removed from the live website.`);
    } catch (err) {
      showToast('err', err.message || 'Could not delete item.');
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 rounded-full border-2 border-crimson border-t-transparent animate-spin mx-auto mb-3" />
          <p className="text-xs font-bold uppercase tracking-widest text-neutral-600">Checking Saved Owner Session...</p>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-crimson-brocade flex items-center justify-center p-5">
        <div className="w-full max-w-md bg-ivory rounded-[32px] p-8 sm:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.5)] border-2 border-zari/60">
          <div className="text-center mb-7">
            <div className="w-16 h-16 rounded-full bg-crimson-deep mx-auto flex items-center justify-center shadow-lg mb-4 border-2 border-zari-light">
              <LotusSvg className="w-9 h-6" />
            </div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.26em] text-crimson">
              SHE FASHION • SECURE OWNER PORTAL
            </p>
            <h1 className="mt-1 font-serif text-3xl font-bold text-neutral-900">Admin Dashboard</h1>
            <p className="mt-1.5 text-xs text-neutral-600">
              Sign in to upload new Saree &amp; Lehenga photos, edit SEO captions, or remove older outfits live.
            </p>
          </div>

          {/* Security Rate-Limit Status Pill */}
          <div className="mb-5 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-zari/45 text-[11px] font-semibold text-neutral-700">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-crimson" />
              Brute-Force Protection Active
            </span>
            <span className={attemptsLeft <= 3 ? 'text-red-600 font-extrabold' : 'text-crimson font-bold'}>
              {attemptsLeft} / 10 attempts left
            </span>
          </div>

          {authError && (
            <div className="mb-5 flex items-start gap-2.5 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          {/* Standard HTML form with autocomplete enabled so owner's iPhone/Android saves password natively */}
          <form onSubmit={handleLogin} autoComplete="on" className="space-y-4">
            <div>
              <label htmlFor="admin-username" className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                Admin Username
              </label>
              <input
                id="admin-username"
                name="username"
                type="text"
                autoComplete="username"
                required
                disabled={isLocked}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full px-4 py-3 rounded-xl bg-white border border-zari/45 text-sm focus:outline-none focus:border-crimson transition disabled:opacity-50"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                Password
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                disabled={isLocked}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="w-full px-4 py-3 rounded-xl bg-white border border-zari/45 text-sm focus:outline-none focus:border-crimson transition disabled:opacity-50"
              />
            </div>

            <label className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-zari/35 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberDevice}
                onChange={(e) => setRememberDevice(e.target.checked)}
                className="accent-crimson w-4 h-4 mt-0.5"
              />
              <span className="text-xs text-neutral-700 leading-snug">
                <strong className="inline-flex items-center gap-1 text-neutral-900">
                  <Smartphone className="w-3.5 h-3.5 text-crimson" />
                  Keep me signed in on this phone (30 days)
                </strong>
                <span className="block text-[11px] text-neutral-500 mt-0.5">
                  Caches your secure session &amp; enables your phone&apos;s built-in password manager.
                </span>
              </span>
            </label>

            <button
              type="submit"
              disabled={loggingIn || isLocked}
              className="w-full py-3.5 rounded-full bg-crimson-deep hover:bg-crimson text-zari-pale text-sm font-bold shadow-lg border border-zari/50 transition disabled:opacity-50"
            >
              {isLocked ? 'Locked (Max 10 Attempts Reached)' : loggingIn ? 'Signing In...' : 'Sign In to Admin Dashboard'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-zari/30 flex items-center justify-between text-xs text-neutral-500">
            <Link to="/" className="inline-flex items-center gap-1.5 font-bold text-crimson hover:underline">
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Website
            </Link>
            <span>Authorised staff only</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-silk-buta pb-20">
      <header className="relative lg:sticky top-0 z-40 bg-crimson-deep text-white border-b-2 border-zari/50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-5 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-crimson border border-zari-light/70 flex items-center justify-center">
              <LotusSvg className="w-6 h-4" />
            </div>
            <div>
              <h1 className="font-serif text-lg font-bold tracking-wider text-zari-pale leading-none">
                SHE FASHION ADMIN
              </h1>
              <div className="mt-1 flex items-center gap-2 text-[11px] text-white/80">
                <Database className="w-3 h-3 text-zari-light" />
                <span>
                  {apiMode === 'cloudflare-d1'
                    ? 'Connected: Cloudflare D1 Live Database'
                    : apiMode === 'local-dev-json'
                    ? 'Connected: Local Dev Persistent DB (data/db.json)'
                    : 'Mode: Static Fallback (Bind D1 DB as "DB" on Cloudflare)'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link to="/" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold transition">
              <ArrowLeft className="w-3.5 h-3.5" />
              View Live Website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zari-light hover:bg-zari-pale text-crimson-deep text-xs font-extrabold transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 pt-8">
        {feedback && (
          <div
            className={`mb-6 flex items-center justify-between gap-3 px-5 py-3.5 rounded-2xl border text-sm font-semibold shadow-sm ${
              feedback.type === 'ok' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-red-50 border-red-200 text-red-800'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {feedback.type === 'ok' ? <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" /> : <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />}
              <span>{feedback.text}</span>
            </div>
            <button type="button" onClick={() => setFeedback(null)}><X className="w-4 h-4" /></button>
          </div>
        )}

        <div className="flex items-center gap-2.5 mb-8">
          <button
            type="button"
            onClick={() => setTab('collection')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition ${
              tab === 'collection' ? 'bg-crimson-deep text-zari-pale border border-zari/50 shadow' : 'bg-white border border-zari/40 text-neutral-700 hover:border-crimson'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            Manage Collection ({items.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('enquiries')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition ${
              tab === 'enquiries' ? 'bg-crimson-deep text-zari-pale border border-zari/50 shadow' : 'bg-white border border-zari/40 text-neutral-700 hover:border-crimson'
            }`}
          >
            <Inbox className="w-4 h-4" />
            Customer Enquiries ({enquiries.length})
          </button>
        </div>

        {tab === 'collection' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 bg-white rounded-[28px] border-2 border-zari/45 p-5 sm:p-7 shadow-md lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-serif text-2xl font-bold text-neutral-900">
                  {editingId ? 'Edit Outfit' : 'Add New Saree / Lehenga'}
                </h2>
                {editingId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(null);
                      setForm(EMPTY_FORM);
                    }}
                    className="text-xs font-bold text-crimson hover:underline"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <form onSubmit={handleSaveItem} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Outfit HD Photo *
                  </label>
                  <div className="flex items-center gap-4">
                    <div className="w-24 h-32 rounded-2xl bg-ivory border border-zari/40 overflow-hidden shrink-0 flex items-center justify-center">
                      {form.image ? (
                        <img src={form.image} alt="Preview" className="w-full h-full object-cover object-top hd-crisp" />
                      ) : (
                        <ImageIcon className="w-7 h-7 text-neutral-300" />
                      )}
                    </div>
                    <div className="flex-1 space-y-2.5">
                      <label className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-crimson-deep hover:bg-crimson text-zari-pale text-xs font-bold transition shadow-sm">
                        <Upload className="w-4 h-4" />
                        {uploadingImg ? 'Optimizing HD Photo...' : 'Upload Photo From Phone / PC'}
                        <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                      </label>
                      <input
                        type="text"
                        value={form.image.startsWith('data:') ? '' : form.image}
                        onChange={(e) => setForm({ ...form, image: e.target.value })}
                        placeholder="Or paste image path (/images/10.jpeg)"
                        className="w-full px-3.5 py-2 rounded-xl bg-ivory border border-zari/40 text-xs focus:outline-none focus:border-crimson"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Outfit Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g., Royal Banarasi Crimson Silk Saree"
                    className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-zari/40 text-sm focus:outline-none focus:border-crimson"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    SEO Caption / Description *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={form.caption}
                    onChange={(e) => setForm({ ...form, caption: e.target.value })}
                    placeholder="Describe the saree/lehenga fabric, embroidery, border, and wedding occasion..."
                    className="w-full px-4 py-2.5 rounded-xl bg-ivory border border-zari/40 text-sm focus:outline-none focus:border-crimson resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                      Category
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-zari/40 text-sm focus:outline-none focus:border-crimson"
                    >
                      {CATEGORIES.filter((c) => c !== 'All Pieces').map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                      Mood Label
                    </label>
                    <input
                      type="text"
                      value={form.mood}
                      onChange={(e) => setForm({ ...form, mood: e.target.value })}
                      placeholder="Royal Crimson"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-zari/40 text-sm focus:outline-none focus:border-crimson"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Fabric &amp; Craftsmanship
                  </label>
                  <input
                    type="text"
                    value={form.fabric}
                    onChange={(e) => setForm({ ...form, fabric: e.target.value })}
                    placeholder="Pure Banarasi Silk & Antique Zari"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-ivory border border-zari/40 text-sm focus:outline-none focus:border-crimson"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-5 pt-1">
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.featured}
                      onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                      className="accent-crimson w-4 h-4"
                    />
                    Feature in Spotlight
                  </label>
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.bridal}
                      onChange={(e) => setForm({ ...form, bridal: e.target.checked })}
                      className="accent-crimson w-4 h-4"
                    />
                    Show in Bridal Collection Arc
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={saving || uploadingImg}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-crimson-deep hover:bg-crimson text-zari-pale text-sm font-bold shadow-lg border border-zari/50 transition disabled:opacity-60"
                >
                  <Plus className="w-4 h-4" />
                  {saving ? 'Publishing Live...' : editingId ? 'Save Changes Live' : 'Publish to Live Website'}
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-bold text-neutral-900">
                  Live Website Collection ({items.length})
                </h2>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Live Synced
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className={`bg-white rounded-2xl border p-3.5 flex gap-4 shadow-sm transition ${
                      editingId === item.id ? 'border-crimson ring-2 ring-crimson/20' : 'border-zari/40'
                    }`}
                  >
                    <img src={item.image} alt={item.title} className="w-20 h-28 rounded-xl object-cover object-top shrink-0 bg-ivory hd-crisp" />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-crimson">{item.category}</span>
                        <h3 className="font-serif text-base font-bold text-neutral-900 truncate mt-0.5">{item.title}</h3>
                        <p className="text-xs text-neutral-500 line-clamp-2 mt-1">{item.caption}</p>
                      </div>
                      <div className="mt-3 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEditClick(item)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-ivory-warm hover:bg-zari-pale text-crimson-deep text-xs font-bold transition"
                        >
                          <Pencil className="w-3 h-3" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-600 text-red-600 hover:text-white text-xs font-bold transition"
                        >
                          <Trash2 className="w-3 h-3" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-[28px] border-2 border-zari/45 p-6 sm:p-8 shadow-sm">
            <h2 className="font-serif text-2xl font-bold text-neutral-900 mb-5">
              Customer Styling &amp; Showroom Enquiries
            </h2>
            {enquiries.length === 0 ? (
              <p className="text-sm text-neutral-500 py-10 text-center">
                No customer enquiries received yet. Submissions from the Contact page appear here automatically.
              </p>
            ) : (
              <div className="space-y-3">
                {enquiries.map((enq) => (
                  <div key={enq.id} className="p-4 rounded-2xl bg-ivory border border-zari/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="font-bold text-neutral-900 text-sm">
                        {enq.name} <span className="ml-2 text-xs font-bold text-crimson">{enq.occasion}</span>
                      </p>
                      <p className="text-xs text-neutral-600 mt-0.5">
                        {enq.phone} {enq.email ? `• ${enq.email}` : ''}
                      </p>
                      {enq.message && <p className="text-xs text-neutral-500 mt-1.5">{enq.message}</p>}
                    </div>
                    <span className="text-[11px] text-neutral-400 shrink-0">{new Date(enq.created_at).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
