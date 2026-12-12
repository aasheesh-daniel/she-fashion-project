import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Heart, Check, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppHref } from '../data/siteConfig';
import { SareeTempleBorder } from './SareeDecor';

export default function BridalArc({ items = [], savedIds = [], onToggleSave }) {
  const bridalItems = items.filter((i) => i.bridal || i.category === 'Bridal Lehengas');
  const deck = bridalItems.length >= 3 ? bridalItems : items.slice(0, 5);
  const [centerIdx, setCenterIdx] = useState(Math.min(2, Math.max(0, deck.length - 1)));

  if (deck.length === 0) return null;

  const safeIdx = centerIdx % deck.length;
  const activeItem = deck[safeIdx];
  const isSaved = savedIds.includes(activeItem.id);

  const step = (dir) => setCenterIdx((prev) => (prev + dir + deck.length) % deck.length);

  return (
    <section id="bridal" className="relative bg-crimson-brocade text-white overflow-hidden">
      <SareeTempleBorder />
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 py-20 sm:py-28">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.28em] text-zari-light font-bold mb-2">
            ROYAL WEDDING TROUSSEAU • JAIPUR
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
            The Bridal <span className="text-zari-light italic">Collection</span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-white/80">
            Click any portrait along the royal bridal arc to inspect our signature wedding lehengas and bridal drapes.
          </p>
        </div>

        <div className="relative mt-10 h-[400px] sm:h-[470px] flex items-center justify-center select-none">
          {deck.map((item, idx) => {
            let offset = idx - safeIdx;
            if (offset > deck.length / 2) offset -= deck.length;
            if (offset < -deck.length / 2) offset += deck.length;

            const abs = Math.abs(offset);
            const isVisible = abs <= 2;
            const translateX = offset * 195;
            const translateY = abs * abs * 24;
            const rotateZ = offset * 10;
            const scale = offset === 0 ? 1 : abs === 1 ? 0.86 : 0.72;
            const opacity = !isVisible ? 0 : offset === 0 ? 1 : abs === 1 ? 0.75 : 0.45;
            const zIndex = 30 - abs * 10;

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setCenterIdx(idx)}
                animate={{ x: translateX, y: translateY, rotate: rotateZ, scale, opacity }}
                transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                style={{ zIndex }}
                className={`absolute w-[235px] sm:w-[280px] aspect-[3/4.2] rounded-[28px] overflow-hidden bg-obsidian focus:outline-none ${
                  offset === 0
                    ? 'border-2 border-zari-light shadow-[0_30px_70px_rgba(0,0,0,0.55)] cursor-default'
                    : 'border border-zari-light/35 shadow-lg cursor-pointer hover:opacity-95'
                }`}
              >
                <img src={item.image} alt={`${item.title} — Bridal Lehenga at She Fashion Jaipur`} className="w-full h-full object-cover object-top hd-crisp" />
                {offset === 0 && (
                  <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-crimson-deep/90 border border-zari-light/60 text-zari-pale text-[10px] font-bold uppercase tracking-widest shadow">
                    Bridal Signature
                  </div>
                )}
              </motion.button>
            );
          })}

          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous bridal piece"
            className="absolute left-2 sm:left-8 z-40 w-12 h-12 rounded-full bg-crimson-deep/90 border border-zari-light/50 shadow-xl hover:bg-zari-light hover:text-crimson-deep text-zari-pale flex items-center justify-center transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next bridal piece"
            className="absolute right-2 sm:right-8 z-40 w-12 h-12 rounded-full bg-crimson-deep/90 border border-zari-light/50 shadow-xl hover:bg-zari-light hover:text-crimson-deep text-zari-pale flex items-center justify-center transition"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-8 text-center max-w-2xl mx-auto"
          >
            <p className="text-[11px] uppercase tracking-[0.24em] text-zari-light font-bold">{activeItem.fabric}</p>
            <h3 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-zari-pale">{activeItem.title}</h3>
            <p className="mt-2 text-sm sm:text-base text-white/85 leading-relaxed">{activeItem.caption}</p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onToggleSave(activeItem.id)}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition ${
                  isSaved ? 'bg-emerald-600 text-white' : 'bg-zari-light hover:bg-zari-pale text-crimson-deep shadow-lg'
                }`}
              >
                {isSaved ? <><Check className="w-4 h-4" /> Saved to Lookbook</> : <><Heart className="w-4 h-4" /> Save Bridal Look</>}
              </button>
              <a
                href={getWhatsAppHref(`Hello She Fashion Jaipur! I would like to book a bridal consultation for "${activeItem.title}".`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Bridal Stylist
              </a>
              <a
                href={SITE_CONFIG.phoneTelHref}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-zari-light/40 text-white text-sm font-bold transition"
              >
                <Phone className="w-4 h-4 text-zari-light" />
                Call {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <SareeTempleBorder flip />
    </section>
  );
}
