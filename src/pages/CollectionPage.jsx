import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Phone, MessageCircle, Sparkles } from 'lucide-react';
import { useSEO } from '../lib/useSEO';
import { SITE_CONFIG, getWhatsAppHref } from '../data/siteConfig';
import { SareeTempleBorder, SareeCornerFiligree } from '../components/SareeDecor';
import OurCollectionRail from '../components/OurCollectionRail';
import BridalArc from '../components/BridalArc';
import FashionInMotion from '../components/FashionInMotion';

export default function CollectionPage({ items = [], savedIds = [], onToggleSave }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All Pieces';
  const initialFocus = searchParams.get('focus') || null;

  const [category, setCategory] = useState(initialCat);
  const [focusedId, setFocusedId] = useState(initialFocus);

  useEffect(() => {
    const c = searchParams.get('category');
    const f = searchParams.get('focus');
    if (c) setCategory(c);
    if (f) setFocusedId(f);
  }, [searchParams]);

  useSEO({
    title: 'Our Collection | Designer Sarees, Bridal Lehengas & Festive Suits — She Fashion Jaipur',
    description:
      'Browse the complete collection of bridal lehengas, Banarasi & Kanjeevaram silk sarees, organza party wear sarees, sharara suits, and Indo-Western couture at She Fashion, Mansarovar, Jaipur.',
    keywords:
      'bridal lehenga collection Jaipur, designer sarees Mansarovar, silk saree showroom Jaipur, festive suits shararas She Fashion',
    path: '/collection'
  });

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    if (cat === 'All Pieces') setSearchParams({});
    else setSearchParams({ category: cat });
  };

  return (
    <div className="bg-silk-buta">
      {/* Decorative Royal Crimson Saree Hero Header */}
      <section className="relative bg-crimson-brocade text-white pt-32 pb-16 overflow-hidden">
        <SareeCornerFiligree position="tl" light />
        <SareeCornerFiligree position="tr" light />
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-10 text-center">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-crimson-deep/90 border border-zari-light/50 text-[11px] font-bold uppercase tracking-[0.26em] text-zari-pale mb-4">
            <Sparkles className="w-3.5 h-3.5 text-zari-light" />
            SHE FASHION • ASTHA ENCLAVE, MANSAROVAR, JAIPUR
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white leading-tight">
            Sarees, Bridal Lehengas &amp; <span className="text-zari-light italic">Designer Couture</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base lg:text-lg text-white/85 max-w-3xl mx-auto leading-relaxed">
            Explore our grand showroom catalog featuring royal bridal lehengas, rich Banarasi &amp; silk sarees,
            festive suits, sharara sets, and Indo-Western reception couture. Visit us in Mansarovar or enquire directly
            on WhatsApp.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={getWhatsAppHref('Hello She Fashion Jaipur! I am browsing Our Collection and would like to know more about your latest Sarees and Bridal Lehengas.')}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shadow-lg transition"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp for Latest Arrivals
            </a>
            <a
              href={SITE_CONFIG.phoneTelHref}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-zari-light hover:bg-zari-pale text-crimson-deep text-xs sm:text-sm font-extrabold shadow-lg transition"
            >
              <Phone className="w-4 h-4" />
              Call {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
      <SareeTempleBorder />

      {/* Main Interactive Collection Rail + Gallery Grid */}
      <OurCollectionRail
        items={items}
        activeCategory={category}
        onCategoryChange={handleCategoryChange}
        focusedItemId={focusedId}
        onFocusItem={setFocusedId}
        savedIds={savedIds}
        onToggleSave={onToggleSave}
        defaultView="grid"
      />

      {/* Bridal Arc + Full HD Viewer */}
      <BridalArc items={items} savedIds={savedIds} onToggleSave={onToggleSave} />
      <FashionInMotion items={items} savedIds={savedIds} onToggleSave={onToggleSave} />

      {/* SEO Rich Editorial Strip */}
      <section className="py-16 bg-ivory-warm border-t border-zari/35">
        <div className="max-w-5xl mx-auto px-5 sm:px-10 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-neutral-900">
            Jaipur&apos;s Finest Destination for <span className="text-crimson italic">Sarees &amp; Bridal Lehengas</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-neutral-700 leading-relaxed">
            Every season, She Fashion at Astha Enclave, Padmani VT Road, Mansarovar Sector 5 curates hundreds of new
            wedding lehengas, Banarasi and Kanjeevaram silk sarees, organza party wear sarees, zardozi sangeet
            lehengas, and festive suits. Only a glimpse is showcased online — visit our flagship showroom in Jaipur to
            experience our complete collection in person.
          </p>
          <div className="mt-6">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-crimson-deep hover:bg-crimson text-zari-pale text-sm font-bold border border-zari/50 transition"
            >
              Get Directions to Astha Enclave Showroom
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
