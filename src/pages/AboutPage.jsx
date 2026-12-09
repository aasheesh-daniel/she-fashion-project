import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Phone, MessageCircle, MapPin } from 'lucide-react';
import { useSEO } from '../lib/useSEO';
import { SITE_CONFIG, getWhatsAppHref } from '../data/siteConfig';
import { SareeTempleBorder, SareeCornerFiligree, ZariMedallionDivider } from '../components/SareeDecor';

const COLLECTION_PILLARS = [
  {
    title: 'Royal Bridal & Wedding Lehengas',
    desc: 'From classic crimson and maroon bridal lehengas to regal ivory, rose-gold, and pastel sangeet silhouettes richly accented with zardozi, dabka, pearl, and sequin embroidery for Jaipur weddings.'
  },
  {
    title: 'Exquisite Silk & Designer Sarees',
    desc: 'An extraordinary showcase of Banarasi brocades, Kanjeevaram temple borders, luminous tissue organzas, Jaipur gota-patti drapes, and glamorous party wear sarees for every celebration.'
  },
  {
    title: 'Festive Suits, Shararas & Indo-Western',
    desc: 'Flattering festive palazzo suits, Chanderi zari shararas, sculpted cape ensembles, and reception gowns curated for bridesmaids, mothers of the bride, and milestone family events.'
  }
];

export default function AboutPage({ items = [] }) {
  useSEO({
    title: "About She Fashion Jaipur | Mansarovar's Premier Saree & Bridal Lehenga Showroom",
    description:
      "Learn about She Fashion — A House of Women's Dreams at Astha Enclave, Mansarovar Sector 5, Jaipur. Celebrated for an exquisite collection of bridal lehengas, silk sarees, designer sarees, and festive suits.",
    keywords:
      'About She Fashion Jaipur, best saree showroom Mansarovar, bridal lehenga store Jaipur, Astha Enclave Padmani VT Road ethnic wear',
    path: '/about'
  });

  const flagshipPhoto = items[0]?.image || '/images/1.jpeg';

  return (
    <div className="bg-silk-buta">
      {/* Ornate Deep Crimson Page Banner */}
      <section className="relative bg-crimson-brocade text-white pt-32 pb-16 overflow-hidden">
        <SareeCornerFiligree position="tl" light />
        <SareeCornerFiligree position="tr" light />
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-10 text-center">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-crimson-deep/90 border border-zari-light/50 text-[11px] font-bold uppercase tracking-[0.26em] text-zari-pale mb-4">
            <Sparkles className="w-3.5 h-3.5 text-zari-light" />
            {SITE_CONFIG.about.eyebrow}
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white leading-tight">
            {SITE_CONFIG.about.headlineMain}{' '}
            <span className="text-zari-light italic">{SITE_CONFIG.about.headlineAccent}</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base lg:text-lg text-white/85 max-w-3xl mx-auto leading-relaxed">
            Celebrated across Jaipur for our grand variety of bridal lehengas, timeless silk &amp; designer sarees, and
            festive couture tailored for unforgettable moments.
          </p>
        </div>
      </section>
      <SareeTempleBorder />

      {/* Flagship Story Split */}
      <section className="py-20 sm:py-24">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative p-2.5 temple-arch bg-gradient-to-b from-zari-light via-crimson-deep to-zari shadow-[0_26px_65px_rgba(90,7,18,0.22)]">
                <div className="temple-arch aspect-[3/4] overflow-hidden bg-crimson-deep">
                  <img
                    src={flagshipPhoto}
                    alt="Inside She Fashion Boutique at Astha Enclave, Mansarovar, Jaipur"
                    className="w-full h-full object-cover object-top hd-crisp"
                  />
                </div>
              </div>
              <div className="absolute -bottom-5 right-2 sm:right-6 bg-crimson-deep text-white px-6 py-4 rounded-2xl shadow-2xl border-2 border-zari-light/60">
                <p className="font-serif text-xl font-bold text-zari-pale">SHE FASHION</p>
                <p className="text-[11px] uppercase tracking-[0.22em] text-zari-light">Sarees • Suits • Lehengas</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7"
            >
              <p className="text-[11px] uppercase tracking-[0.28em] text-crimson font-extrabold mb-2">
                OUR HERITAGE &amp; SHOWROOM PROMISE
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-neutral-900 leading-tight">
                Jaipur&apos;s Grand Collection of{' '}
                <span className="text-crimson italic">Sarees &amp; Bridal Lehengas.</span>
              </h2>
              <p className="mt-5 text-base sm:text-lg text-neutral-800 leading-relaxed">{SITE_CONFIG.about.lead}</p>
              <p className="mt-4 text-sm sm:text-base text-neutral-600 leading-relaxed">{SITE_CONFIG.about.story}</p>

              {/* 3 Collection Pillars replacing old highlights */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-zari/40">
                {SITE_CONFIG.about.highlights.map((h) => (
                  <div key={h.value} className="p-4 rounded-2xl bg-white border border-zari/45 shadow-sm">
                    <p className="font-serif text-2xl font-bold text-crimson">{h.value}</p>
                    <p className="mt-1.5 text-xs sm:text-sm text-neutral-700 font-medium leading-snug">{h.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  to="/collection"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-crimson-deep hover:bg-crimson text-zari-pale text-sm font-bold border border-zari/50 shadow-lg transition"
                >
                  Explore Our Collection
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={SITE_CONFIG.phoneTelHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-ivory-warm text-crimson-deep text-sm font-bold border border-zari/55 transition"
                >
                  <Phone className="w-4 h-4 text-crimson" />
                  Call {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Deep Crimson Saree Brocade Showcase of Our 3 Signature Strengths */}
      <section className="relative bg-crimson-brocade text-white py-20 sm:py-24 overflow-hidden">
        <SareeTempleBorder className="absolute top-0 inset-x-0" />
        <div className="max-w-[1400px] mx-auto px-5 sm:px-10 pt-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <ZariMedallionDivider label="WHAT AWAITS YOU AT SHE FASHION" dark />
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white">
              Curated for Every <span className="text-zari-light italic">Indian Celebration</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COLLECTION_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="relative p-7 sm:p-8 rounded-[28px] bg-crimson-deep/80 border-2 border-zari/45 shadow-xl"
              >
                <span className="inline-flex w-11 h-11 rounded-full bg-zari-light text-crimson-deep font-serif font-extrabold text-lg items-center justify-center mb-5 shadow">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-2xl font-bold text-zari-pale">{pillar.title}</h3>
                <p className="mt-3 text-sm sm:text-base text-white/85 leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>

          {/* Real Showroom Invitation Banner */}
          <div className="mt-12 p-6 sm:p-8 rounded-[28px] bg-white/10 backdrop-blur-md border border-zari-light/40 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <MapPin className="w-6 h-6 text-zari-light shrink-0 mt-1" />
              <div>
                <p className="font-serif text-xl sm:text-2xl font-bold text-zari-pale">
                  Visit Our Mansarovar Flagship Showroom
                </p>
                <p className="text-sm text-white/85 mt-1">{SITE_CONFIG.address}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/contact"
                className="px-6 py-3 rounded-full bg-zari-light hover:bg-zari-pale text-crimson-deep text-xs sm:text-sm font-extrabold transition"
              >
                View Store Photos &amp; Map
              </Link>
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
        <SareeTempleBorder flip className="absolute bottom-0 inset-x-0" />
      </section>
    </div>
  );
}
