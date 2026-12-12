import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowUp, Phone, MessageCircle, MapPin, Clock, Instagram, Facebook } from 'lucide-react';
import { LotusSvg } from './BrandMark';
import { SareeTempleBorder } from './SareeDecor';
import { SITE_CONFIG, getWhatsAppHref } from '../data/siteConfig';

export default function Footer() {
  return (
    <footer className="relative bg-crimson-brocade text-white pb-14 overflow-hidden">
      <SareeTempleBorder />

      <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-10 pt-16 sm:pt-20">
        {/* Top Heritage Statement + Brand Wordmark */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-14 border-b border-zari/30">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.28em] text-zari-light font-bold mb-2">
              {SITE_CONFIG.brandSubtitle} • MANSAROVAR, JAIPUR
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] tracking-tight">
              Woven with heritage.
              <br />
              Draped for <span className="text-zari-light italic">today.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/85 max-w-xl leading-relaxed">
              She Fashion is Jaipur&apos;s trusted destination for bridal lehengas, Banarasi &amp; Kanjeevaram silk
              sarees, designer party wear sarees, festive suits, and royal wedding trousseaus.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.phoneTelHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-zari-light hover:bg-zari-pale text-crimson-deep text-xs sm:text-sm font-extrabold shadow-lg transition"
              >
                <Phone className="w-4 h-4" />
                Call {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shadow-lg transition"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Chat
              </a>
                          <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="She Fashion Jaipur on Instagram"
                title="Instagram"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full text-white shadow-lg ring-1 ring-white/30 transition hover:scale-110 bg-gradient-to-tr from-[#FEDA75] via-[#D62976] to-[#4F5BD5]"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="She Fashion Jaipur on Facebook"
                title="Facebook"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full text-white shadow-lg ring-1 ring-white/30 transition hover:scale-110 bg-[#1877F2] hover:bg-[#1465d6]"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-start lg:items-end">
            <LotusSvg className="w-16 h-11 mb-2" />
            <p className="font-serif text-3xl sm:text-4xl font-bold tracking-[0.2em] text-zari-pale">SHE FASHION</p>
            <p className="text-[11px] uppercase tracking-[0.28em] text-zari-light mt-1">
              Sarees • Suits • Lehengas
            </p>
          </div>
        </div>

        {/* FULL SEO-FRIENDLY VISUAL SITEMAP */}
        <nav aria-label="Website Sitemap" className="py-14">
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-10">
            <span className="h-px w-10 sm:w-20 bg-gradient-to-r from-transparent to-zari-light/70" />
            <h3 className="font-serif text-base sm:text-lg font-bold tracking-[0.3em] uppercase text-zari-pale">
              Sitemap
            </h3>
            <span className="h-px w-10 sm:w-20 bg-gradient-to-l from-transparent to-zari-light/70" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-sm">
            {/* Column 1: Main Pages */}
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-zari-light mb-4">
                Main Pages
              </p>
              <ul className="space-y-2.5 text-white/85">
                <li><Link to="/" className="hover:text-zari-light transition">Home — Jaipur Showroom Walkthrough</Link></li>
                <li><Link to="/collection" className="hover:text-zari-light transition">Our Collection — Sarees &amp; Lehengas</Link></li>
                <li><Link to="/about" className="hover:text-zari-light transition">About She Fashion Jaipur</Link></li>
                <li><Link to="/contact" className="hover:text-zari-light transition">Contact &amp; Store Location</Link></li>
                <li><Link to="/admin" className="inline-flex items-center gap-1.5 text-zari-pale hover:text-white transition"><ShieldCheck className="w-3.5 h-3.5" /> Owner Admin Dashboard</Link></li>
              </ul>
            </div>

            {/* Column 2: Saree & Lehenga Categories (SEO Deep Links) */}
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-zari-light mb-4">
                Shop By Category
              </p>
              <ul className="space-y-2.5 text-white/85">
                <li><Link to="/collection?category=Bridal%20Lehengas" className="hover:text-zari-light transition">Bridal Lehengas in Jaipur</Link></li>
                <li><Link to="/collection?category=Designer%20Sarees" className="hover:text-zari-light transition">Designer &amp; Silk Sarees Mansarovar</Link></li>
                <li><Link to="/collection?category=Festive%20Suits" className="hover:text-zari-light transition">Festive Suits, Shararas &amp; Palazzos</Link></li>
                <li><Link to="/collection?category=Indo-Western" className="hover:text-zari-light transition">Indo-Western Cape Couture</Link></li>
                <li><Link to="/collection?category=Evening%20Gowns" className="hover:text-zari-light transition">Reception &amp; Evening Gowns</Link></li>
              </ul>
            </div>

            {/* Column 3: Interactive Boutique Experiences */}
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-zari-light mb-4">
                Boutique Highlights
              </p>
              <ul className="space-y-2.5 text-white/85">
                <li><Link to="/#try-the-look" className="hover:text-zari-light transition">Try the Look — Couture Stylist</Link></li>
                <li><Link to="/#bridal" className="hover:text-zari-light transition">Royal Bridal Trousseau Arc</Link></li>
                <li><Link to="/#weave" className="hover:text-zari-light transition">Three Silks, One Weave Studio</Link></li>
                <li><a href={SITE_CONFIG.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-zari-light transition">Google Maps Directions to Astha Enclave</a></li>
                <li><a href={getWhatsAppHref()} target="_blank" rel="noreferrer" className="hover:text-zari-light transition">Book Styling Appointment on WhatsApp</a></li>
              </ul>
            </div>

            {/* Column 4: Store Address & Direct Contact */}
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-zari-light mb-4">
                Mansarovar Flagship Store
              </p>
              <ul className="space-y-3 text-white/85">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-zari-light shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{SITE_CONFIG.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-zari-light shrink-0" />
                  <a href={SITE_CONFIG.phoneTelHref} className="font-bold text-zari-pale hover:underline">
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-zari-light shrink-0" />
                  <span>{SITE_CONFIG.hours}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0"><Instagram className="w-3.5 h-3.5 text-[#E1306C]" /></span>
                  <a href={SITE_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    Instagram
                  </a>
                  <span className="text-white/40">•</span>
                  <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0"><Facebook className="w-3.5 h-3.5 text-[#1877F2]" /></span>
                  <a href={SITE_CONFIG.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    Facebook
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* SEO Locality & Specialty Keywords Bar */}
          <div className="mt-10 pt-6 border-t border-white/15 text-xs text-white/70 leading-relaxed">
            <strong className="text-zari-pale">She Fashion Jaipur Specialties:</strong> Bridal Lehengas in Jaipur •
            Banarasi Silk Sarees • Kanjeevaram &amp; Organza Sarees • Party Wear Designer Sarees in Mansarovar •
            Wedding Trousseau Showroom at Astha Enclave, Padmani VT Road, Mansarovar Sector 5, Jaipur 302020 •
            Festive Sharara Suits, Palazzo Sets &amp; Indo-Western Couture.
          </div>
        </nav>

        {/* Bottom Copyright + Back to Top */}
        <div className="pt-6 border-t border-zari/25 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/70">
          <p>© {new Date().getFullYear()} She Fashion, Mansarovar, Jaipur. All rights reserved.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 text-zari-pale hover:text-white font-semibold transition"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
