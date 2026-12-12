import React, { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ShieldCheck, Menu, X, Phone } from 'lucide-react';
import { BrandMedallion } from './BrandMark';
import { SITE_CONFIG } from '../data/siteConfig';

// the 4 pages in the top menu
const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/collection', label: 'Our Collection', end: false },
  { to: '/about', label: 'About', end: false },
  { to: '/contact', label: 'Contact', end: false }
];

export default function Navbar({ savedCount = 0, onOpenLookbook }) {
  // is the phone menu open or closed
  const [mobileOpen, setMobileOpen] = useState(false);
  // which page we are on right now (to highlight the right link)
  const location = useLocation();

  return (
    // the header floats at the top of the screen on every page
    <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-4 flex justify-center pointer-events-none">
      <motion.nav
        initial={{ y: -28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Primary Navigation"
        // the dark crimson pill that holds the logo, links and buttons
        className="pointer-events-auto relative flex items-center justify-between gap-2 sm:gap-4 pl-2 pr-2 sm:pl-2.5 sm:pr-3 py-1.5 rounded-full bg-crimson-deep/95 backdrop-blur-xl border border-zari-light/45 shadow-[0_14px_40px_rgba(32,4,8,0.5)] w-full max-w-md sm:max-w-none sm:w-auto"
      >
        {/* LOGO + brand name (the brand name is only shown on phones, desktop shows the links instead) */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-zari-light rounded-full"
          aria-label="She Fashion Jaipur Home"
        >
          <BrandMedallion size="sm" />
          <div className="sm:hidden text-left leading-none min-w-0">
            <p className="font-serif text-[15px] font-bold tracking-[0.12em] text-zari-pale whitespace-nowrap">SHE FASHION</p>
            {/* the little tagline is hidden on very small phones so nothing gets squeezed */}
            <p className="hidden min-[380px]:block mt-1 text-[8px] uppercase tracking-[0.14em] text-zari-light/90 whitespace-nowrap">
              Sarees • Suits • Lehengas
            </p>
          </div>
        </Link>

        {/* MENU LINKS (tablet and bigger screens) */}
        <ul className="hidden sm:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = link.end ? location.pathname === '/' : location.pathname.startsWith(link.to);
            return (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  // active link = dark text on a gold pill, other links = soft cream-gold text that is easy to read on the crimson
                  className={`relative block px-3.5 md:px-4 py-2 rounded-full text-xs md:text-[13px] font-semibold tracking-wide whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-zari-light ${
                    isActive ? 'text-crimson-deep' : 'text-zari-pale hover:text-white hover:bg-white/10'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-zari-light via-zari-pale to-zari-light shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>

        {/* RIGHT SIDE BUTTONS */}
        <div className="flex items-center gap-1.5">
          {/* call button (laptop and bigger) */}
          <a
            href={SITE_CONFIG.phoneTelHref}
            aria-label={`Call She Fashion at ${SITE_CONFIG.phoneDisplay}`}
            title={`Call ${SITE_CONFIG.phoneDisplay}`}
            className="hidden md:flex items-center gap-1.5 h-9 px-3.5 rounded-full bg-white/10 hover:bg-zari text-zari-pale hover:text-crimson-deep border border-zari-light/30 text-xs font-bold whitespace-nowrap transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>

          {/* saved looks (lookbook) button with the little number badge */}
          <button
            type="button"
            onClick={onOpenLookbook}
            aria-label="Open Saved Lookbook"
            className="relative flex items-center justify-center w-9 h-9 rounded-full bg-crimson-bright hover:bg-crimson-soft text-white border border-zari-light/40 transition-transform hover:scale-105"
          >
            <ShoppingBag className="w-4 h-4" />
            {savedCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-zari-light text-crimson-deep text-[10px] font-extrabold flex items-center justify-center shadow">
                {savedCount}
              </span>
            )}
          </button>

          {/* admin shield (tablet and bigger - on phones it lives inside the menu) */}
          <Link
            to="/admin"
            onClick={() => setMobileOpen(false)}
            aria-label="Open Admin Dashboard"
            title="Admin Dashboard"
            className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-zari-pale border border-white/15 transition-colors"
          >
            <ShieldCheck className="w-4 h-4" />
          </Link>

          {/* hamburger button (phones only) */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Mobile Menu"
            aria-expanded={mobileOpen}
            className="sm:hidden flex items-center justify-center w-9 h-9 rounded-full bg-white/10 text-zari-pale border border-white/15"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </motion.nav>

      {/* PHONE MENU (opens under the pill) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto sm:hidden fixed top-[68px] inset-x-3 rounded-3xl bg-crimson-deep/95 backdrop-blur-xl border border-zari-light/35 p-3 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `w-full text-left px-4 py-3 rounded-2xl text-[15px] font-semibold transition-colors ${
                      isActive ? 'bg-zari-light text-crimson-deep' : 'text-zari-pale hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <a
                href={SITE_CONFIG.phoneTelHref}
                className="mt-1.5 flex items-center justify-center gap-2 w-full px-4 py-3 rounded-2xl bg-crimson-bright text-white text-sm font-bold border border-zari-light/30"
              >
                <Phone className="w-4 h-4" />
                Call {SITE_CONFIG.phoneDisplay}
              </a>
              <Link
                to="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-2xl text-zari-light/90 hover:text-white text-xs font-semibold"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin Dashboard
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
