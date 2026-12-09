import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, X, ChevronLeft, ChevronRight, Heart, Check, MessageCircle, Phone } from 'lucide-react';
import { LotusSvg } from './BrandMark';
import { SITE_CONFIG, getWhatsAppHref } from '../data/siteConfig';

export default function FashionInMotion({ items = [], savedIds = [], onToggleSave }) {
  const reels = items.slice(0, 6);
  const [modalIdx, setModalIdx] = useState(null);

  useEffect(() => {
    if (modalIdx === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setModalIdx(null);
      if (e.key === 'ArrowRight') setModalIdx((p) => (p + 1) % reels.length);
      if (e.key === 'ArrowLeft') setModalIdx((p) => (p - 1 + reels.length) % reels.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalIdx, reels.length]);

  if (reels.length === 0) return null;

  const activeReel = modalIdx !== null ? reels[modalIdx] : null;
  const prevReel = modalIdx !== null ? reels[(modalIdx - 1 + reels.length) % reels.length] : null;
  const nextReel = modalIdx !== null ? reels[(modalIdx + 1) % reels.length] : null;

  return (
    <section className="py-20 sm:py-24 bg-silk-buta overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-crimson font-extrabold mb-2">
              HIGH-DEFINITION COUTURE GALLERY
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900">
              Couture, <span className="text-crimson italic">in HD focus.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-700 max-w-md">
            Tap any vertical portrait card to open the crisp, full-resolution HD viewer with zero blur and direct
            WhatsApp &amp; Call access.
          </p>
        </div>

        <div className="flex gap-6 overflow-x-auto no-scrollbar pt-3 pb-14 -mb-10 px-3 -mx-3 snap-x snap-mandatory">
          {reels.map((reel, idx) => (
            <motion.button
              key={reel.id}
              type="button"
              whileHover={{ y: -8 }}
              onClick={() => setModalIdx(idx)}
              className="group relative shrink-0 w-[240px] sm:w-[275px] aspect-[3/4.5] rounded-[28px] overflow-hidden bg-crimson-deep border-2 border-zari/45 shadow-[0_18px_42px_rgba(90,7,18,0.16)] snap-start text-left focus:outline-none"
            >
              <img
                src={reel.image}
                alt={`${reel.title} — HD Look at She Fashion Jaipur`}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 hd-crisp"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-crimson-deep/90 via-black/10 to-black/20" />

              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-12 h-12 rounded-full bg-crimson-deep/75 backdrop-blur-md border border-zari-light/65 text-zari-pale flex items-center justify-center group-hover:bg-zari-light group-hover:text-crimson-deep group-hover:scale-110 transition-all shadow-lg">
                  <Eye className="w-5 h-5" />
                </span>
              </span>

              <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-crimson-deep/85 border border-zari-light/50 text-[10px] font-bold uppercase tracking-widest text-zari-pale">
                HD Look 0{idx + 1}
              </div>

              <div className="absolute bottom-4 inset-x-4 text-white">
                <p className="text-[10px] uppercase tracking-[0.2em] text-zari-light font-bold">{reel.category}</p>
                <p className="font-serif text-lg font-bold leading-tight mt-0.5 text-zari-pale">{reel.title}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* CRISP FULL-HD LIGHTBOX MODAL — ZERO BLUR, ZERO KEN-BURNS DISTORTION, CLEAN SIDE DETAILS */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/95 flex items-center justify-center p-4 sm:p-6"
            onClick={() => setModalIdx(null)}
          >
            <button
              type="button"
              onClick={() => setModalIdx(null)}
              aria-label="Close HD Viewer"
              className="absolute top-5 right-5 z-50 w-11 h-11 rounded-full bg-crimson-deep border border-zari-light/50 hover:bg-zari-light hover:text-crimson-deep text-white flex items-center justify-center transition shadow-xl"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full max-w-6xl flex items-center justify-center gap-5" onClick={(e) => e.stopPropagation()}>
              {/* Crisp Left Neighbor Preview (dimmed, NEVER blurred) */}
              {prevReel && (
                <button
                  type="button"
                  onClick={() => setModalIdx((modalIdx - 1 + reels.length) % reels.length)}
                  className="hidden xl:block relative w-[180px] aspect-[3/4] rounded-2xl overflow-hidden opacity-45 hover:opacity-80 border border-zari-light/30 transition-all focus:outline-none shrink-0"
                >
                  <img src={prevReel.image} alt={prevReel.title} className="w-full h-full object-cover object-top hd-crisp" />
                </button>
              )}

              {/* Center Split Card: Ultra-Sharp Uncropped HD Image + Clean Crimson Detail Side Panel (No text obscuring photo!) */}
              <motion.div
                key={activeReel.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="relative w-full max-w-4xl max-h-[88vh] rounded-[30px] overflow-hidden bg-crimson-deep border-2 border-zari-light/60 shadow-[0_30px_90px_rgba(0,0,0,0.9)] grid grid-cols-1 md:grid-cols-12"
              >
                {/* Left / Top: Pure HD Unobstructed Photo */}
                <div className="md:col-span-7 bg-obsidian flex items-center justify-center p-3 sm:p-4 max-h-[55vh] md:max-h-[86vh]">
                  <img
                    src={activeReel.image}
                    alt={`${activeReel.title} — Full HD View`}
                    className="max-h-[50vh] md:max-h-[80vh] w-auto max-w-full object-contain rounded-2xl hd-crisp"
                  />
                </div>

                {/* Right / Bottom: Clean Editorial Details Panel */}
                <div className="md:col-span-5 bg-crimson-brocade p-6 sm:p-7 flex flex-col justify-between text-white overflow-y-auto">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-crimson-deep border border-zari-light/45">
                        <LotusSvg className="w-4 h-3" />
                        <span className="text-[10px] font-bold tracking-[0.2em] text-zari-pale uppercase">SHE FASHION</span>
                      </div>
                      <span className="text-xs font-bold text-zari-light">0{modalIdx + 1} / 0{reels.length}</span>
                    </div>

                    <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-zari-light">
                      {activeReel.category}
                    </span>
                    <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-zari-pale leading-snug">
                      {activeReel.title}
                    </h3>
                    <p className="mt-2 text-xs uppercase tracking-wider text-white/75 font-semibold">
                      {activeReel.fabric}
                    </p>
                    <p className="mt-4 text-sm text-white/90 leading-relaxed">{activeReel.caption}</p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/15 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => onToggleSave(activeReel.id)}
                      className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold transition ${
                        savedIds.includes(activeReel.id)
                          ? 'bg-emerald-600 text-white'
                          : 'bg-zari-light hover:bg-zari-pale text-crimson-deep shadow-lg'
                      }`}
                    >
                      {savedIds.includes(activeReel.id) ? (
                        <><Check className="w-4 h-4" /> Saved in Lookbook</>
                      ) : (
                        <><Heart className="w-4 h-4" /> Save This Look</>
                      )}
                    </button>

                    <div className="grid grid-cols-2 gap-2.5">
                      <a
                        href={getWhatsAppHref(`Hello She Fashion Jaipur! I loved "${activeReel.title}" (${activeReel.category}) on your website.`)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        WhatsApp
                      </a>
                      <a
                        href={SITE_CONFIG.phoneTelHref}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-zari-light/40 text-white text-xs font-bold transition"
                      >
                        <Phone className="w-3.5 h-3.5 text-zari-light" />
                        Call Us
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>

              {nextReel && (
                <button
                  type="button"
                  onClick={() => setModalIdx((modalIdx + 1) % reels.length)}
                  className="hidden xl:block relative w-[180px] aspect-[3/4] rounded-2xl overflow-hidden opacity-45 hover:opacity-80 border border-zari-light/30 transition-all focus:outline-none shrink-0"
                >
                  <img src={nextReel.image} alt={nextReel.title} className="w-full h-full object-cover object-top hd-crisp" />
                </button>
              )}

              <button
                type="button"
                onClick={() => setModalIdx((modalIdx - 1 + reels.length) % reels.length)}
                aria-label="Previous look"
                className="absolute left-1 sm:left-3 w-11 h-11 rounded-full bg-crimson-deep/90 border border-zari-light/50 hover:bg-zari-light hover:text-crimson-deep text-white flex items-center justify-center transition shadow-xl"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setModalIdx((modalIdx + 1) % reels.length)}
                aria-label="Next look"
                className="absolute right-1 sm:right-3 w-11 h-11 rounded-full bg-crimson-deep/90 border border-zari-light/50 hover:bg-zari-light hover:text-crimson-deep text-white flex items-center justify-center transition shadow-xl"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
