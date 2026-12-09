import React from 'react';

export function SareeTempleBorder({ flip = false, className = '' }) {
  return (
    <div aria-hidden="true" className={`w-full overflow-hidden select-none leading-none ${flip ? 'rotate-180' : ''} ${className}`}>
      <div className="h-[3px] w-full bg-gradient-to-r from-zari-deep via-zari-light to-zari-deep" />
      <div className="relative w-full h-9 sm:h-11 bg-gradient-to-r from-crimson-deep via-crimson-dark to-crimson-deep flex items-center">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 1200 44" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="sareeTempleUnit" x="0" y="0" width="60" height="44" patternUnits="userSpaceOnUse">
              <line x1="0" y1="4" x2="60" y2="4" stroke="#E6C27A" strokeWidth="1" strokeOpacity="0.65" />
              <polygon points="0,38 15,10 30,38" fill="#C9973E" fillOpacity="0.24" stroke="#E6C27A" strokeWidth="1" />
              <polygon points="30,38 45,10 60,38" fill="#C9973E" fillOpacity="0.24" stroke="#E6C27A" strokeWidth="1" />
              <polygon points="15,19 20,27 15,34 10,27" fill="#E6C27A" fillOpacity="0.78" />
              <polygon points="45,19 50,27 45,34 40,27" fill="#E6C27A" fillOpacity="0.78" />
              <circle cx="30" cy="14" r="2.2" fill="#F6E7C8" fillOpacity="0.9" />
              <circle cx="0" cy="14" r="2.2" fill="#F6E7C8" fillOpacity="0.9" />
              <circle cx="60" cy="14" r="2.2" fill="#F6E7C8" fillOpacity="0.9" />
              <line x1="0" y1="40" x2="60" y2="40" stroke="#E6C27A" strokeWidth="1.2" strokeOpacity="0.85" />
            </pattern>
          </defs>
          <rect width="1200" height="44" fill="url(#sareeTempleUnit)" />
        </svg>
      </div>
      <div className="h-[2px] w-full bg-gradient-to-r from-zari-deep via-zari-pale to-zari-deep" />
    </div>
  );
}

export function SareeCornerFiligree({ position = 'tl', light = false }) {
  const posClasses = {
    tl: 'top-2.5 left-2.5',
    tr: 'top-2.5 right-2.5 -scale-x-100',
    bl: 'bottom-2.5 left-2.5 -scale-y-100',
    br: 'bottom-2.5 right-2.5 -scale-x-100 -scale-y-100'
  };
  const stroke = light ? '#E6C27A' : '#8B0D1D';
  const accent = light ? '#F6E7C8' : '#C9973E';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className={`pointer-events-none absolute w-11 h-11 sm:w-14 sm:h-14 z-20 ${posClasses[position] || posClasses.tl}`}
      fill="none"
    >
      <path d="M4 58V14C4 8.5 8.5 4 14 4H58" stroke={stroke} strokeWidth="1.8" strokeOpacity="0.85" />
      <path d="M10 48V17C10 13.1 13.1 10 17 10H48" stroke={accent} strokeWidth="1.2" strokeOpacity="0.9" />
      <path d="M14 14C20 14 26 17 28 24C21 26 14 21 14 14Z" fill={accent} fillOpacity="0.45" stroke={stroke} strokeWidth="1.1" />
      <circle cx="14" cy="14" r="2.6" fill={accent} />
      <circle cx="34" cy="10" r="1.6" fill={accent} />
      <circle cx="10" cy="34" r="1.6" fill={accent} />
    </svg>
  );
}

export function ZariMedallionDivider({ label = '', dark = false }) {
  return (
    <div className="flex items-center justify-center gap-3 my-4">
      <span className={`h-[1.5px] w-12 sm:w-20 ${dark ? 'bg-gradient-to-r from-transparent to-zari-light' : 'bg-gradient-to-r from-transparent to-crimson/60'}`} />
      <svg aria-hidden="true" viewBox="0 0 36 20" className="w-8 h-4 shrink-0" fill="none">
        <path d="M18 1L24 10L18 19L12 10L18 1Z" fill={dark ? '#E6C27A' : '#8B0D1D'} fillOpacity="0.9" />
        <circle cx="6" cy="10" r="2.2" fill="#C9973E" />
        <circle cx="30" cy="10" r="2.2" fill="#C9973E" />
      </svg>
      {label ? (
        <span className={`text-[11px] uppercase tracking-[0.28em] font-bold ${dark ? 'text-zari-light' : 'text-crimson'}`}>
          {label}
        </span>
      ) : null}
      <svg aria-hidden="true" viewBox="0 0 36 20" className="w-8 h-4 shrink-0" fill="none">
        <path d="M18 1L24 10L18 19L12 10L18 1Z" fill={dark ? '#E6C27A' : '#8B0D1D'} fillOpacity="0.9" />
        <circle cx="6" cy="10" r="2.2" fill="#C9973E" />
        <circle cx="30" cy="10" r="2.2" fill="#C9973E" />
      </svg>
      <span className={`h-[1.5px] w-12 sm:w-20 ${dark ? 'bg-gradient-to-l from-transparent to-zari-light' : 'bg-gradient-to-l from-transparent to-crimson/60'}`} />
    </div>
  );
}
