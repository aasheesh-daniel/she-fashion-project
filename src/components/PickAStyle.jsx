import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { SareeTempleBorder } from './SareeDecor';

const POSTER_PALETTES = [
  { bg: 'from-[#5A0712] to-[#8B0D1D]', text: '#F6E7C8' },
  { bg: 'from-[#3B102C] to-[#6B1F4E]', text: '#F3D6E8' },
  { bg: 'from-[#7A0C1D] to-[#B0162B]', text: '#FFE8D4' },
  { bg: 'from-[#5E4521] to-[#8C6833]', text: '#FFF3DA' },
  { bg: 'from-[#7B2816] to-[#A93E23]', text: '#FDE8D7' },
  { bg: 'from-[#164A3D] to-[#236B59]', text: '#E6F7F0' },
  { bg: 'from-[#4B2D39] to-[#7D4B5D]', text: '#FCE8EE' },
  { bg: 'from-[#2A1A1F] to-[#5A0712]', text: '#E6C27A' }
];

export default function PickAStyle({ items = [], onPickItem }) {
  const scrollRef = useRef(null);

  const scrollDeck = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 350, behavior: 'smooth' });
  };

  return (
    <section className="relative bg-crimson-brocade text-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 py-20 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-zari-light font-bold mb-2">
              SIGNATURE EDIT • SAREES, LEHENGAS &amp; SUITS
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white">
              Pick a <span className="text-zari-light italic">Couture.</span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-white/80 max-w-lg">
              Rich colour stories inspired by Rajasthani royal textiles and heirloom zari weaves. Tap any editorial card
              to inspect it on Our Collection page.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollDeck(-1)}
              aria-label="Scroll couture deck left"
              className="w-11 h-11 rounded-full border border-zari-light/45 bg-crimson-deep/80 flex items-center justify-center text-zari-pale hover:bg-zari-light hover:text-crimson-deep transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollDeck(1)}
              aria-label="Scroll couture deck right"
              className="w-11 h-11 rounded-full border border-zari-light/45 bg-crimson-deep/80 flex items-center justify-center text-zari-pale hover:bg-zari-light hover:text-crimson-deep transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div ref={scrollRef} style={{ perspective: '1200px' }} className="flex gap-6 overflow-x-auto no-scrollbar pb-14 pt-3 -mb-8 px-3 -mx-3 snap-x">
          {items.map((item, idx) => {
            const palette = POSTER_PALETTES[idx % POSTER_PALETTES.length];
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => onPickItem(item)}
                initial={{ opacity: 0, rotateY: -26, scale: 0.92 }}
                whileInView={{ opacity: 1, rotateY: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: Math.min(idx * 0.06, 0.35), ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`group relative shrink-0 w-[275px] sm:w-[315px] h-[450px] sm:h-[495px] rounded-[30px] overflow-hidden bg-gradient-to-b ${palette.bg} border-2 border-zari-light/45 hover:border-zari-pale p-4 flex flex-col justify-between text-left snap-start shadow-[0_24px_55px_rgba(0,0,0,0.38)] focus:outline-none`}
              >
                <div className="relative z-10 flex items-start justify-between gap-2">
                  <span className="font-serif font-extrabold uppercase text-2xl sm:text-3xl leading-[0.96] tracking-tight drop-shadow" style={{ color: palette.text }}>
                    {item.mood}
                  </span>
                  <span className="w-9 h-9 rounded-full bg-black/30 backdrop-blur-md border border-zari-light/45 text-zari-pale flex items-center justify-center shrink-0 group-hover:bg-zari-light group-hover:text-crimson-deep transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <div className="relative flex-1 my-3 rounded-[22px] overflow-hidden border border-zari-light/30 shadow-inner bg-obsidian">
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.category} at She Fashion Jaipur`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 hd-crisp"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                </div>

                <div className="relative z-10 flex items-end justify-between gap-2 text-white">
                  <div className="min-w-0">
                    <p className="font-serif text-base font-bold truncate text-zari-pale">{item.title}</p>
                    <p className="text-[11px] uppercase tracking-wider text-white/80 truncate">{item.fabric}</p>
                  </div>
                  <span className="shrink-0 px-2.5 py-1 rounded-full bg-zari-light/20 border border-zari-light/45 text-[10px] font-bold uppercase tracking-wider text-zari-pale">
                    Explore
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
      <SareeTempleBorder flip />
    </section>
  );
}
