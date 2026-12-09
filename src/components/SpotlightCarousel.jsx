import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ArrowRight } from 'lucide-react';

export default function SpotlightCarousel({ items = [], savedIds = [], onToggleSave }) {
  const featured = items.filter((i) => i.featured);
  const list = featured.length >= 4 ? featured : items;

  const poeticPhrases = [
    'Grand Collection of Bridal Lehengas & Silk Sarees in Jaipur.',
    'Banarasi, Kanjeevaram & Designer Sarees at Astha Enclave.',
    'She Fashion — A House of Women’s Dreams in Mansarovar.',
    'Royal Wedding Trousseau, Festive Suits & Designer Drapes.'
  ];
  const marqueeList = [...poeticPhrases, ...poeticPhrases, ...poeticPhrases];

  return (
    <section className="py-20 sm:py-24 bg-ivory-warm overflow-hidden border-t border-zari/30">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-crimson font-extrabold mb-2">
              MOST LOVED IN JAIPUR
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900">
              In the <span className="text-crimson italic">Spotlight.</span>
            </h2>
          </div>
          <Link
            to="/collection"
            className="self-start sm:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-crimson-deep text-zari-pale text-xs font-bold uppercase tracking-widest hover:bg-crimson transition border border-zari/50"
          >
            Open Full Collection
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="flex gap-6 overflow-x-auto no-scrollbar pt-3 pb-14 -mb-10 px-3 -mx-3 snap-x snap-mandatory">
          {list.map((item, idx) => {
            const isSaved = savedIds.includes(item.id);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.3) }}
                className="group relative shrink-0 w-[285px] sm:w-[325px] aspect-[3/4.15] rounded-[28px] overflow-hidden bg-crimson-deep border-2 border-zari/45 snap-start shadow-[0_18px_42px_rgba(90,7,18,0.16)] hover:shadow-[0_26px_54px_rgba(90,7,18,0.28)] transition-all"
              >
                <img
                  src={item.image}
                  alt={`${item.title} — ${item.category} at She Fashion Jaipur`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 hd-crisp"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-crimson-deep/95 via-black/20 to-transparent" />

                <button
                  type="button"
                  onClick={() => onToggleSave(item.id)}
                  aria-label="Save piece"
                  className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md border transition ${
                    isSaved
                      ? 'bg-crimson-bright border-zari-light text-white'
                      : 'bg-crimson-deep/70 border-zari-light/40 text-zari-pale hover:bg-crimson'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                </button>

                <div className="absolute bottom-5 inset-x-5 text-white">
                  <p className="text-[10px] uppercase tracking-[0.24em] text-zari-light font-bold">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-serif text-xl sm:text-2xl font-bold leading-snug text-zari-pale">{item.title}</h3>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="text-xs text-white/85 truncate">{item.fabric}</span>
                    <button
                      type="button"
                      onClick={() => onToggleSave(item.id)}
                      className="shrink-0 px-3.5 py-1.5 rounded-full bg-zari-light/20 hover:bg-zari-light hover:text-crimson-deep border border-zari-light/45 text-[11px] font-bold transition"
                    >
                      {isSaved ? 'Saved ✓' : 'Save Look'}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="mt-14 border-y-2 border-zari/50 bg-crimson-deep py-4 overflow-hidden select-none">
        <div className="flex w-max animate-marquee-slow whitespace-nowrap">
          {marqueeList.map((line, i) => (
            <span key={i} className="font-serif italic text-base sm:text-lg text-zari-pale mx-8 inline-flex items-center">
              {line}
              <span className="ml-16 w-1.5 h-1.5 rounded-full bg-zari-light inline-block" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
