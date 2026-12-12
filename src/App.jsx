import React, { Component, useCallback, useEffect, useState } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { INITIAL_COLLECTION } from './data/initialCollection';
import { fetchCollection } from './lib/api';
import { scrollToSection } from './lib/heroLayout';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { BottomTicker } from './components/CrimsonMarquee';
import LookbookDrawer from './components/LookbookDrawer';
import AdminDashboard from './components/AdminDashboard';

import HomePage from './pages/HomePage';
import CollectionPage from './pages/CollectionPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

const SAVED_KEY = 'she_fashion_saved_looks';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error?.message || 'Unexpected rendering error' };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-ivory flex items-center justify-center p-6 text-center">
          <div className="max-w-md bg-white border-2 border-zari/60 rounded-3xl p-8 shadow-xl">
            <h1 className="font-serif text-3xl font-bold text-crimson-deep">She Fashion Jaipur</h1>
            <p className="mt-3 text-sm text-neutral-600">{this.state.errorMessage}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 px-6 py-2.5 rounded-full bg-crimson-deep text-zari-pale text-xs font-bold"
            >
              Reload Website
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      setTimeout(() => {
        scrollToSection(id);
      }, 250);
      return;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const [items, setItems] = useState(INITIAL_COLLECTION);
  const [apiMode, setApiMode] = useState('');
  const [lookbookOpen, setLookbookOpen] = useState(false);
  const [savedIds, setSavedIds] = useState(() => {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  const loadCollection = useCallback(async () => {
    const res = await fetchCollection();
    if (Array.isArray(res.items)) {
      setItems(res.items);
      setApiMode(res.mode || '');
    }
  }, []);

  useEffect(() => {
    loadCollection();
  }, [loadCollection]);

  const toggleSaveLook = (id) => {
    setSavedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(SAVED_KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  if (isAdminRoute) {
    return (
      <ErrorBoundary>
        <AdminDashboard items={items} apiMode={apiMode} onRefresh={loadCollection} />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-ivory text-neutral-900 pb-7">
        <ScrollManager />
        <Navbar savedCount={savedIds.length} onOpenLookbook={() => setLookbookOpen(true)} />

        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={<HomePage items={items} savedIds={savedIds} onToggleSave={toggleSaveLook} />}
            />
            <Route
              path="/collection"
              element={<CollectionPage items={items} savedIds={savedIds} onToggleSave={toggleSaveLook} />}
            />
            <Route path="/about" element={<AboutPage items={items} />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
        <BottomTicker />

        <LookbookDrawer
          open={lookbookOpen}
          onClose={() => setLookbookOpen(false)}
          items={items}
          savedIds={savedIds}
          onToggleSave={toggleSaveLook}
        />
      </div>
    </ErrorBoundary>
  );
}
