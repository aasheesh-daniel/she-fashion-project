import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SareeTempleBorder, ZariMedallionDivider } from './SareeDecor';

export default function SixMoods({ items = [], onSelectMood }) {
  const moods = items.slice(0, 6);

  return (
    <section className="relative bg-silk-buta overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10 py-20 sm:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-crimson-deep text-zari-pale text-[10px] uppercase tracking-[0.26em] font-bold mb-3 border border-zari/50">
              CURATED SAREE &amp; LEHENGA PALETTE
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900">
              Six Moods. <span className="text-crimson italic">Timeless Drapes.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-700 max-w-md leading-relaxed">
            From crimson bridal couture to champagne silk and royal plum — tap any temple arch to open matching
            sarees, bridal lehengas, and festive suits on Our Collection page.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 sm:gap-6">
          {moods.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onSelectMood(item)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="group relative flex flex-col items-center text-left focus:outline-none"
            >
              <div className="relative w-full aspect-[3/4.35] temple-arch p-[3px] bg-gradient-to-b from-zari-light via-crimson-deep to-zari shadow-[0_18px_40px_rgba(90,7,18,0.16)] group-hover:shadow-[0_24px_50px_rgba(90,7,18,0.28)] transition-all">
                <div className="relative w-full h-full temple-arch overflow-hidden bg-crimson-deep">
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.category} at She Fashion Jaipur`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 hd-crisp"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-crimson-deep/90 via-black/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
                  <span className="absolute top-4 right-4 w-8 h-8 rounded-full bg-crimson-deep/80 backdrop-blur-md border border-zari-light/60 text-zari-pale flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                  <div className="absolute inset-x-3.5 bottom-4">
                    <span className="inline-block w-2.5 h-2.5 rounded-full mb-1.5 ring-2 ring-zari-light/70" style={{ backgroundColor: item.accent || '#8B0D1D' }} />
                    <p className="text-sm font-serif font-bold text-white leading-snug">{item.mood}</p>
                    <p className="text-[11px] text-zari-pale/90 truncate mt-0.5">{item.category}</p>
                  </div>
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        <div className="mt-10">
          <ZariMedallionDivider label="SHE FASHION • ASTHA ENCLAVE JAIPUR" />
        </div>
      </div>
      <SareeTempleBorder />
    </section>
  );
}
