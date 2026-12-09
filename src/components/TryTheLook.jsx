import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Heart, Check, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppHref } from '../data/siteConfig';
import { SareeCornerFiligree } from './SareeDecor';

const DEFAULT_STYLING = (item) => [
  { item: item.title, detail: item.fabric || 'Signature Couture Weave' },
  { item: 'Matched Embroidered Dupatta / Pallu', detail: 'Coordinated zari & border finishing' },
  { item: 'Jaipur Kundan & Pearl Jewelry Pairing', detail: 'Styled for weddings & grand festivities' },
  { item: 'In-Store Fitting at Mansarovar Showroom', detail: 'Custom tailoring guidance at Astha Enclave' }
];

export default function TryTheLook({ items = [], savedIds = [], onToggleSave }) {
  const [selectedId, setSelectedId] = useState(null);
  const looks = items.slice(0, 8);
  const selectedLook = looks.find((item) => item.id === selectedId) || null;

  return (
    <section id="try-the-look" className="relative py-20 sm:py-24 bg-gradient-to-b from-ivory-warm via-ivory to-ivory-warm overflow-hidden border-b border-zari/30">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-crimson font-extrabold mb-2">
              INTERACTIVE COUTURE STYLIST
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900">
              Try the <span className="text-crimson italic">Look.</span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-neutral-700 max-w-xl">
              {looks.length} curated bridal lehenga, saree &amp; festive ensembles styled head to toe. Tap any look to
              inspect every couture detail in crisp HD.
            </p>
          </div>
          {selectedLook && (
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-crimson-deep text-zari-pale text-xs font-bold hover:bg-crimson transition-colors border border-zari/50"
            >
              <X className="w-3.5 h-3.5" />
              Back to All Looks
            </button>
          )}
        </div>

        <div className="relative min-h-[540px] sm:min-h-[600px]">
          <AnimatePresence mode="wait">
            {!selectedLook ? (
              <motion.div key="runway-lineup" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex gap-5 sm:gap-7 overflow-x-auto no-scrollbar pb-12 pt-3 -mb-6 px-3 -mx-3 snap-x">
                {looks.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    layoutId={`look-card-${item.id}`}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: idx * 0.04 }}
                    whileHover={{ y: -8 }}
                    className="group relative shrink-0 w-[250px] sm:w-[285px] snap-start text-left focus:outline-none"
                  >
                    <div className="relative aspect-[3/4.25] rounded-[28px] overflow-hidden bg-crimson-deep border-2 border-zari/45 group-hover:border-crimson shadow-[0_20px_48px_rgba(90,7,18,0.14)] group-hover:shadow-[0_28px_60px_rgba(90,7,18,0.24)] transition-all">
                      <img
                        src={item.image}
                        alt={`${item.title} — ${item.category} at She Fashion Jaipur`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 hd-crisp"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-crimson-deep/90 via-transparent to-transparent" />
                      <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-crimson-deep/90 border border-zari-light/50 text-[10px] font-bold uppercase tracking-wider text-zari-pale">
                        Look 0{idx + 1}
                      </div>
                      <div className="absolute inset-x-4 bottom-4">
                        <p className="font-serif text-lg font-bold text-white leading-tight">{item.title}</p>
                        <p className="text-[11px] text-zari-light mt-1 uppercase tracking-wider font-semibold">{item.category}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between px-1">
                      <span className="text-xs font-semibold text-neutral-600 truncate pr-2">{item.fabric}</span>
                      <span className="text-xs font-bold text-crimson shrink-0 group-hover:translate-x-0.5 transition-transform">
                        Inspect Look →
                      </span>
                    </div>
                  </motion.button>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="runway-focused"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-crimson-brocade rounded-[34px] p-6 sm:p-10 border-2 border-zari/55 shadow-[0_28px_70px_rgba(64,6,14,0.3)] overflow-hidden"
              >
                <SareeCornerFiligree position="tl" light />
                <SareeCornerFiligree position="tr" light />
                <SareeCornerFiligree position="bl" light />
                <SareeCornerFiligree position="br" light />

                <div className="lg:col-span-5 relative flex flex-col items-center z-10">
                  <motion.div
                    layoutId={`look-card-${selectedLook.id}`}
                    className="relative w-full max-w-[380px] aspect-[3/4.2] rounded-[28px] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.45)] border-2 border-zari-light/65 bg-obsidian"
                  >
                    <img src={selectedLook.image} alt={`${selectedLook.title} — High Definition View`} className="w-full h-full object-cover object-top hd-crisp" />
                  </motion.div>

                  <div className="mt-5 flex items-center gap-2.5 overflow-x-auto no-scrollbar max-w-full py-1">
                    {looks.map((thumb) => (
                      <button
                        key={thumb.id}
                        type="button"
                        onClick={() => setSelectedId(thumb.id)}
                        className={`shrink-0 w-12 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                          thumb.id === selectedLook.id ? 'border-zari-light scale-105 shadow-lg' : 'border-white/25 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={thumb.image} alt={thumb.title} className="w-full h-full object-cover object-top" />
                      </button>
                    ))}
                  </div>
                </div>

                <motion.div
                  initial={{ x: 32, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="lg:col-span-7 flex flex-col justify-between z-10 text-white"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-zari-light/20 border border-zari-light/50 text-zari-pale text-[11px] font-bold uppercase tracking-wider">
                        <Sparkles className="w-3.5 h-3.5" />
                        {selectedLook.category} • In-Store Exclusive
                      </span>
                      <button type="button" onClick={() => setSelectedId(null)} className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors" aria-label="Close focus view">
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <h3 className="font-serif text-3xl sm:text-4xl font-bold text-zari-pale">{selectedLook.title}</h3>
                    <p className="mt-2.5 text-sm sm:text-base text-white/85 leading-relaxed">{selectedLook.caption}</p>

                    <div className="mt-6 space-y-3">
                      <p className="text-[11px] uppercase tracking-[0.24em] text-zari-light font-bold">
                        Styled Head to Toe — Ensemble Components
                      </p>
                      {(selectedLook.styling || DEFAULT_STYLING(selectedLook)).map((piece, i) => (
                        <div key={i} className="flex items-center justify-between gap-4 p-3.5 rounded-2xl bg-white/10 backdrop-blur-sm border border-zari-light/25 hover:border-zari-light/60 transition-colors">
                          <div className="flex items-center gap-3.5">
                            <span className="w-8 h-8 rounded-full bg-zari-light text-crimson-deep text-xs font-extrabold flex items-center justify-center shrink-0">
                              0{i + 1}
                            </span>
                            <div>
                              <p className="text-sm font-bold text-white">{piece.item}</p>
                              <p className="text-xs text-white/75">{piece.detail}</p>
                            </div>
                          </div>
                          <span className="text-[10px] uppercase tracking-wider font-bold text-zari-light shrink-0">Available</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-white/15 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onToggleSave(selectedLook.id)}
                      className={`inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold transition-all ${
                        savedIds.includes(selectedLook.id) ? 'bg-emerald-600 text-white' : 'bg-zari-light hover:bg-zari-pale text-crimson-deep'
                      }`}
                    >
                      {savedIds.includes(selectedLook.id) ? (
                        <><Check className="w-4 h-4" /> Saved to Lookbook</>
                      ) : (
                        <><Heart className="w-4 h-4" /> Save This Look</>
                      )}
                    </button>

                    <a
                      href={getWhatsAppHref(`Hello She Fashion Jaipur! I loved "${selectedLook.title}" (${selectedLook.category}) from your Try the Look collection. Could you share more details?`)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors shadow-lg"
                    >
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp Us
                    </a>

                    <a
                      href={SITE_CONFIG.phoneTelHref}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-zari-light/35 text-xs sm:text-sm font-bold transition-colors"
                    >
                      <Phone className="w-4 h-4 text-zari-light" />
                      Call {SITE_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
