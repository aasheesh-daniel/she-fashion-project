import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  Check,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  GalleryHorizontalEnd,
  MessageCircle,
  Phone,
  Sparkles,
  X
} from 'lucide-react';
import { CATEGORIES } from '../data/initialCollection';
import { SITE_CONFIG, getWhatsAppHref } from '../data/siteConfig';
import { SareeCornerFiligree } from './SareeDecor';

function WoodenHangerSvg() {
  return (
    <svg viewBox="0 0 180 54" className="w-40 h-12 mx-auto -mb-1.5 drop-shadow-sm" fill="none">
      <path d="M90 18V12C90 7.5 93.8 4 98 4C102.2 4 105.5 7 105.5 11C105.5 14 103.5 16.5 100.5 17.5" stroke="#D4A24B" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M90 19L22 46C18.5 47.4 19.5 52 23.5 52H156.5C160.5 52 161.5 47.4 158 46L90 19Z" fill="url(#woodHanger)" stroke="#6E4725" strokeWidth="1.5" />
      <defs>
        <linearGradient id="woodHanger" x1="20" y1="20" x2="160" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#D7A167" />
          <stop offset="0.5" stopColor="#9C6937" />
          <stop offset="1" stopColor="#7C4F26" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function OurCollectionRail({
  items = [],
  activeCategory = 'All Pieces',
  onCategoryChange,
  focusedItemId,
  onFocusItem,
  savedIds = [],
  onToggleSave,
  defaultView = 'rail'
}) {
  const [viewMode, setViewMode] = useState(defaultView);
  const [activeSwatchIdx, setActiveSwatchIdx] = useState(0);
  const railRef = useRef(null);

  const filtered = activeCategory === 'All Pieces' ? items : items.filter((item) => item.category === activeCategory);
  const focusedItem = filtered.find((i) => i.id === focusedItemId) || null;

  useEffect(() => {
    setActiveSwatchIdx(0);
  }, [focusedItemId]);

  const scrollRail = (dir) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  return (
    <section id="collection" className="py-20 sm:py-24 bg-silk-buta relative overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-crimson-deep text-zari-pale text-[11px] font-bold uppercase tracking-[0.26em] border border-zari/50 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-zari-light" />
            OUR COLLECTION • SAREES, BRIDAL LEHENGAS &amp; SUITS
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900">
            Every piece, <span className="text-crimson italic">on the rail.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-neutral-700">
            Tap any hanging ensemble on our boutique rail to inspect its silk weave, embroidery details, and enquire
            directly via Call or WhatsApp.
          </p>
        </div>

        {/* Filter Pills + View Mode Toggle */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  onCategoryChange(cat);
                  onFocusItem(null);
                }}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 ${
                  isActive
                    ? 'bg-crimson-deep text-zari-pale border border-zari-light/60 shadow-[0_8px_22px_rgba(90,7,18,0.3)]'
                    : 'bg-white border border-zari/45 text-neutral-800 hover:border-crimson hover:text-crimson'
                }`}
              >
                {cat}
              </button>
            );
          })}

          <div className="ml-1 inline-flex items-center p-1 rounded-full bg-white border border-zari/45 shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode('rail')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                viewMode === 'rail' ? 'bg-crimson-deep text-zari-pale' : 'text-neutral-600 hover:text-crimson'
              }`}
            >
              <GalleryHorizontalEnd className="w-3.5 h-3.5" />
              Rail
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode('grid');
                onFocusItem(null);
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                viewMode === 'grid' ? 'bg-crimson-deep text-zari-pale' : 'text-neutral-600 hover:text-crimson'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Gallery
            </button>
          </div>
        </div>

        {viewMode === 'rail' ? (
          <div className="mt-12 relative">
            <div className="relative pt-4">
              <div className="rail-rod h-3 w-full rounded-full relative z-10" />

              <button
                type="button"
                onClick={() => scrollRail(-1)}
                aria-label="Slide rail left"
                className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-crimson-deep text-zari-pale border border-zari-light/50 shadow-xl items-center justify-center hover:bg-crimson transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(1)}
                aria-label="Slide rail right"
                className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-30 w-12 h-12 rounded-full bg-crimson-deep text-zari-pale border border-zari-light/50 shadow-xl items-center justify-center hover:bg-crimson transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {filtered.length === 0 ? (
                <div className="py-20 text-center text-neutral-600 text-sm bg-white/80 rounded-3xl border border-zari/35 mt-6">
                  No pieces in this category yet. Visit She Fashion Mansarovar or add new arrivals from the Admin Dashboard.
                </div>
              ) : (
                <div ref={railRef} className="flex gap-6 sm:gap-8 overflow-x-auto no-scrollbar px-4 sm:px-14 pb-10 pt-1 -mt-2 snap-x snap-mandatory">
                  {filtered.map((item) => {
                    const isFocused = focusedItem && focusedItem.id === item.id;
                    const isDimmed = Boolean(focusedItem && !isFocused);

                    return (
                      <motion.div
                        key={item.id}
                        layout
                        animate={{
                          scale: isFocused ? 1.06 : isDimmed ? 0.90 : 1,
                          opacity: isDimmed ? 0.42 : 1,
                          filter: isDimmed ? 'blur(3px)' : 'blur(0px)'
                        }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className={`shrink-0 w-[245px] sm:w-[275px] snap-center flex flex-col items-center ${isFocused ? 'z-20' : 'z-10'}`}
                      >
                        <button type="button" onClick={() => onFocusItem(isFocused ? null : item.id)} className="group w-full text-center focus:outline-none">
                          <WoodenHangerSvg />
                          <div
                            className={`relative aspect-[3/4.15] w-full rounded-[24px] overflow-hidden bg-crimson-deep border-2 transition-all duration-300 ${
                              isFocused
                                ? 'border-crimson shadow-[0_26px_60px_rgba(90,7,18,0.32)]'
                                : 'border-zari/50 shadow-[0_14px_34px_rgba(90,7,18,0.12)] group-hover:border-crimson group-hover:-translate-y-1'
                            }`}
                          >
                            <img src={item.image} alt={`${item.title} — ${item.category} at She Fashion Jaipur`} loading="lazy" className="w-full h-full object-cover object-top hd-crisp" />
                            <div className="absolute inset-0 bg-gradient-to-t from-crimson-deep/90 via-transparent to-transparent opacity-85" />
                            <div className="absolute bottom-3.5 inset-x-3.5 text-left text-white">
                              <p className="text-[10px] uppercase tracking-widest text-zari-light font-bold">{item.category}</p>
                              <p className="font-serif text-base font-bold leading-snug truncate">{item.title}</p>
                            </div>
                          </div>
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>

            <AnimatePresence mode="wait">
              {focusedItem && (
                <motion.div
                  key={focusedItem.id}
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                  className="mt-2 max-w-4xl mx-auto rounded-[30px] bg-crimson-brocade text-white border-2 border-zari/60 shadow-[0_26px_70px_rgba(64,6,14,0.32)] p-6 sm:p-9 relative overflow-hidden"
                >
                  <SareeCornerFiligree position="tl" light />
                  <SareeCornerFiligree position="br" light />

                  <button
                    type="button"
                    onClick={() => onFocusItem(null)}
                    aria-label="Close inspector"
                    className="absolute top-5 right-5 z-20 w-9 h-9 rounded-full bg-white/15 hover:bg-zari-light hover:text-crimson-deep text-white flex items-center justify-center transition"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-7 text-center sm:text-left">
                    <img
                      src={focusedItem.image}
                      alt={focusedItem.title}
                      className="w-40 sm:w-44 aspect-[3/4] rounded-2xl object-cover object-top shrink-0 border-2 border-zari-light/60 shadow-xl hd-crisp"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-[11px] uppercase tracking-[0.24em] text-zari-light font-bold">
                        {focusedItem.category} • {focusedItem.fabric || 'Signature Couture'}
                      </span>
                      <h3 className="mt-1 font-serif text-2xl sm:text-4xl font-bold text-zari-pale">{focusedItem.title}</h3>
                      <p className="mt-2.5 text-sm sm:text-base text-white/85 leading-relaxed">{focusedItem.caption}</p>

                      <div className="mt-5 flex flex-wrap items-center justify-center sm:justify-start gap-3">
                        <span className="text-[11px] uppercase tracking-wider text-zari-pale/80 font-semibold">Color Story:</span>
                        {(focusedItem.colors || ['#8B0D1D', '#C9973E', '#FAF5EE']).map((hex, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setActiveSwatchIdx(i)}
                            aria-label={`Color swatch ${i + 1}`}
                            className={`w-6 h-6 rounded-full border-2 transition-transform ${
                              activeSwatchIdx === i ? 'scale-125 ring-2 ring-zari-light ring-offset-2 ring-offset-crimson-deep border-white' : 'border-white/70'
                            }`}
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-center sm:justify-start gap-3">
                        <button
                          type="button"
                          onClick={() => onToggleSave(focusedItem.id)}
                          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition ${
                            savedIds.includes(focusedItem.id)
                              ? 'bg-emerald-600 text-white'
                              : 'bg-zari-light hover:bg-zari-pale text-crimson-deep shadow'
                          }`}
                        >
                          {savedIds.includes(focusedItem.id) ? (
                            <><Check className="w-4 h-4" /> Saved in Lookbook</>
                          ) : (
                            <><Heart className="w-4 h-4" /> Save to Lookbook</>
                          )}
                        </button>
                        <a
                          href={getWhatsAppHref(`Hello She Fashion Jaipur! I would like to enquire about "${focusedItem.title}" (${focusedItem.category}) from Our Collection.`)}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition shadow"
                        >
                          <MessageCircle className="w-4 h-4" />
                          WhatsApp Enquiry
                        </a>
                        <a
                          href={SITE_CONFIG.phoneTelHref}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-zari-light/35 text-white text-xs sm:text-sm font-bold transition"
                        >
                          <Phone className="w-4 h-4 text-zari-light" />
                          Call {SITE_CONFIG.phoneDisplay}
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((item, idx) => {
              const isSaved = savedIds.includes(item.id);
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.3) }}
                  className="group rounded-[28px] bg-white border-2 border-zari/35 hover:border-crimson overflow-hidden shadow-[0_14px_36px_rgba(90,7,18,0.08)] hover:shadow-[0_24px_54px_rgba(90,7,18,0.18)] transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-crimson-deep">
                    <img
                      src={item.image}
                      alt={`${item.title} — ${item.category} at She Fashion Mansarovar Jaipur`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 hd-crisp"
                    />
                    <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-crimson-deep/90 border border-zari-light/50 text-[10px] font-bold uppercase tracking-wider text-zari-pale">
                      {item.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleSave(item.id)}
                      aria-label="Save item"
                      className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition shadow ${
                        isSaved ? 'bg-crimson text-white' : 'bg-white/95 text-crimson-deep hover:bg-crimson hover:text-white'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between bg-gradient-to-b from-white to-ivory/70">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-crimson">{item.fabric}</p>
                      <h3 className="mt-1 font-serif text-2xl font-bold text-neutral-900 leading-snug">{item.title}</h3>
                      <p className="mt-2.5 text-sm text-neutral-600 leading-relaxed">{item.caption}</p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-zari/30 flex items-center justify-between gap-2">
                      <a
                        href={getWhatsAppHref(`Hello She Fashion Jaipur! I'm interested in "${item.title}" (${item.category}).`)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-crimson-deep hover:bg-crimson text-zari-pale text-xs font-bold transition"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        WhatsApp
                      </a>
                      <a
                        href={SITE_CONFIG.phoneTelHref}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ivory-warm hover:bg-zari-pale text-crimson-deep text-xs font-bold border border-zari/45 transition"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        Call Showroom
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
