import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Sparkles } from 'lucide-react';
import { SareeCornerFiligree } from './SareeDecor';

export default function FeelTheDrape({ items = [] }) {
  const showcase = items.slice(0, 6);
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing || showcase.length === 0) return;
    const id = setInterval(() => setActiveIdx((prev) => (prev + 1) % showcase.length), 4500);
    return () => clearInterval(id);
  }, [playing, showcase.length]);

  const current = showcase[activeIdx] || showcase[0];
  const leftThumbs = showcase.slice(0, 3);
  const rightThumbs = showcase.slice(3, 6);

  if (!current) return null;

  return (
    <section className="py-20 sm:py-24 bg-silk-buta overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        <div className="text-center mb-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-crimson font-extrabold mb-2">
            HD EDITORIAL LOOKBOOK
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900">
            Feel the <span className="text-crimson italic">drape.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="hidden lg:flex lg:col-span-2 flex-col gap-4">
            {leftThumbs.map((thumb, idx) => (
              <button
                key={thumb.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`relative aspect-[3/3.9] rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                  activeIdx === idx ? 'border-crimson scale-[1.04] shadow-xl' : 'border-zari/35 opacity-75 hover:opacity-100'
                }`}
              >
                <img src={thumb.image} alt={thumb.title} className="w-full h-full object-cover object-top hd-crisp" />
              </button>
            ))}
          </div>

          <div className="lg:col-span-8">
            <div className="relative aspect-[4/5] sm:aspect-[16/9.6] rounded-[32px] overflow-hidden bg-crimson-brocade shadow-[0_28px_70px_rgba(64,6,14,0.28)] border-2 border-zari/65">
              <SareeCornerFiligree position="tl" light />
              <SareeCornerFiligree position="tr" light />

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55 }}
                  className="absolute inset-0 flex items-center justify-center p-4 sm:p-6"
                >
                  {/* Sharp HD foreground portrait on regal crimson brocade — ZERO zoom blur */}
                  <img
                    src={current.image}
                    alt={`${current.title} — ${current.category} at She Fashion Jaipur`}
                    className="relative z-10 h-full w-auto max-w-full object-contain rounded-2xl border border-zari-light/50 shadow-[0_20px_50px_rgba(0,0,0,0.6)] hd-crisp"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute top-4 inset-x-5 z-20 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-crimson-deep/90 border border-zari-light/45 backdrop-blur-md text-[10px] font-bold uppercase tracking-[0.2em] text-zari-pale">
                  <Sparkles className="w-3 h-3 text-zari-light" />
                  HD Showcase • 0{activeIdx + 1} / 0{showcase.length}
                </span>
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
                  className="w-10 h-10 rounded-full bg-crimson-deep/90 hover:bg-zari-light hover:text-crimson-deep border border-zari-light/45 text-white flex items-center justify-center transition"
                >
                  {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>
              </div>

              <div className="absolute bottom-0 inset-x-0 z-20 p-5 sm:p-7 bg-gradient-to-t from-black/90 via-black/55 to-transparent text-white">
                <p className="text-[11px] uppercase tracking-[0.22em] text-zari-light font-bold">
                  {current.category} • {current.fabric}
                </p>
                <h3 className="font-serif text-xl sm:text-3xl font-bold text-zari-pale mt-0.5">{current.title}</h3>
                <p className="text-xs sm:text-sm text-white/85 max-w-2xl line-clamp-2 mt-1">{current.caption}</p>

                <div className="mt-4 flex items-center gap-2">
                  {showcase.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      aria-label={`View ${item.title}`}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        activeIdx === idx ? 'flex-1 bg-zari-light' : 'w-7 bg-white/30 hover:bg-white/60'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 text-center">
              <Link
                to="/collection"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-crimson-deep hover:bg-crimson text-zari-pale text-sm font-bold border border-zari/60 shadow-[0_12px_30px_rgba(90,7,18,0.28)] transition hover:scale-[1.03]"
              >
                Explore Full Saree &amp; Lehenga Collection
              </Link>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-2 flex-col gap-4">
            {rightThumbs.map((thumb, idx) => {
              const realIdx = idx + 3;
              return (
                <button
                  key={thumb.id}
                  type="button"
                  onClick={() => setActiveIdx(realIdx)}
                  className={`relative aspect-[3/3.9] rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                    activeIdx === realIdx ? 'border-crimson scale-[1.04] shadow-xl' : 'border-zari/35 opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={thumb.image} alt={thumb.title} className="w-full h-full object-cover object-top hd-crisp" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
