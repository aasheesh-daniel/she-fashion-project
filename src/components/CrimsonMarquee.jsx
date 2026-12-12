import React from 'react';

const MARQUEE_WORDS = [
  'SHE FASHION JAIPUR',
  'DESIGNER SILK SAREES',
  'ROYAL BRIDAL LEHENGAS',
  'BANARASI & KANJEEVARAM DRAPES',
  'FESTIVE SUITS & SHARARAS',
  'INDO-WESTERN COUTURE',
  'ASTHA ENCLAVE MANSAROVAR',
  "A HOUSE OF WOMEN'S DREAMS"
];

export function CrimsonMarquee() {
  const repeated = [...MARQUEE_WORDS, ...MARQUEE_WORDS];
  return (
    <div className="relative w-full overflow-hidden bg-crimson-deep border-y-2 border-zari/65 py-4 select-none shadow-md">
      <div className="flex whitespace-nowrap animate-marquee">
        {repeated.map((word, idx) => (
          <span key={idx} className="inline-flex items-center text-[11px] sm:text-xs font-bold uppercase tracking-[0.28em] text-zari-pale mx-5">
            {word}
            <span className="ml-10 w-1.5 h-1.5 rounded-full bg-zari-light inline-block" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function BottomTicker() {
  const items = [
    'SHE FASHION • MANSAROVAR, JAIPUR',
    'DESIGNER SAREES & BRIDAL LEHENGAS',
    '52/210 ASTHA ENCLAVE, PADMANI VT RD',
    'CALL OR WHATSAPP: 08005796031',
    'FESTIVE SUITS • SHARARAS • GOWNS',
    "A HOUSE OF WOMEN'S DREAMS"
  ];
  const repeated = [...items, ...items];

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 h-7 bg-obsidian/95 backdrop-blur-md border-t border-zari/40 overflow-hidden flex items-center select-none">
      <div className="flex whitespace-nowrap animate-marquee-slow">
        {repeated.map((txt, idx) => (
          <span key={idx} className="inline-flex items-center text-[10px] font-semibold uppercase tracking-[0.24em] text-zari-pale/90 mx-6">
            {txt}
            <span className="ml-12 text-zari-light">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
