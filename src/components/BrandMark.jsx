import React, { useId } from 'react';

// ---------------------------------------------------------------
// LotusSvg = the small gold lotus flower drawing.
// It is used inside the round logo (and also on its own in a few places).
// ---------------------------------------------------------------
export function LotusSvg({ className = 'w-6 h-6' }) {
  // every lotus on the page needs its own gradient id, otherwise two lotuses fight over one id
  const rawId = useId();
  const gid = `sfGold${rawId.replace(/:/g, '')}`;

  return (
    <svg viewBox="0 0 64 42" fill="none" className={className} aria-hidden="true">
      {/* middle petal */}
      <path d="M32 4C27 12 24 20 24 27C24 31 27.5 34 32 34C36.5 34 40 31 40 27C40 20 37 12 32 4Z" fill={`url(#${gid})`} />
      {/* the two petals next to the middle one */}
      <path d="M32 34C25 34 18 29 14 21C19 20 25 23 28 29" stroke={`url(#${gid})`} strokeWidth="2.4" strokeLinecap="round" fill={`url(#${gid})`} fillOpacity="0.82" />
      <path d="M32 34C39 34 46 29 50 21C45 20 39 23 36 29" stroke={`url(#${gid})`} strokeWidth="2.4" strokeLinecap="round" fill={`url(#${gid})`} fillOpacity="0.82" />
      {/* the two outer petals */}
      <path d="M27 34C18 35 10 32 5 26C12 25 19 27 24 31" fill={`url(#${gid})`} fillOpacity="0.58" />
      <path d="M37 34C46 35 54 32 59 26C52 25 45 27 40 31" fill={`url(#${gid})`} fillOpacity="0.58" />
      {/* tiny gold dot under the flower */}
      <circle cx="32" cy="38.5" r="2" fill="#E6C27A" />
      <defs>
        <linearGradient id={gid} x1="8" y1="4" x2="56" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F6E0A6" />
          <stop offset="0.5" stopColor="#D4A24B" />
          <stop offset="1" stopColor="#F3D692" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// ---------------------------------------------------------------
// BrandMedallion = the round She Fashion logo (crimson circle, gold ring,
// lotus on top, "SHE" and "FASHION" underneath).
//
// The whole logo is ONE svg drawing, so the words can never wrap, shift
// or spill out of the circle. They are always perfectly centred, at any size.
//
// size can be:  'sm' (small)   'md' (normal, used in the navbar)   'lg' (big)
// ---------------------------------------------------------------
export function BrandMedallion({ size = 'md' }) {
  // unique ids for this logo's gradients (so two logos on one page do not clash)
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');

  // how big the circle is for each size name
  const box = size === 'lg' ? 'w-28 h-28' : size === 'sm' ? 'w-11 h-11' : 'w-14 h-14';

  return (
    <span
      className={`${box} relative inline-block shrink-0 rounded-full shadow-[0_6px_22px_rgba(90,7,18,0.55)] transition-transform duration-300 group-hover:scale-105`}
    >
      <svg
        viewBox="0 0 100 100"
        className="block w-full h-full"
        role="img"
        aria-label="She Fashion Jaipur logo"
      >
        <defs>
          {/* crimson background of the circle */}
          <linearGradient id={`bg${uid}`} x1="14" y1="8" x2="86" y2="94" gradientUnits="userSpaceOnUse">
            <stop stopColor="#C81E34" />
            <stop offset="0.5" stopColor="#8B0D1D" />
            <stop offset="1" stopColor="#5A0712" />
          </linearGradient>
          {/* gold used for the outer ring and the words */}
          <linearGradient id={`gold${uid}`} x1="10" y1="6" x2="90" y2="94" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F6E0A6" />
            <stop offset="0.5" stopColor="#E6C27A" />
            <stop offset="1" stopColor="#F3D692" />
          </linearGradient>
        </defs>

        {/* the crimson circle with its gold outer ring */}
        <circle cx="50" cy="50" r="47.5" fill={`url(#bg${uid})`} stroke={`url(#gold${uid})`} strokeWidth="3" />
        {/* thin gold ring inside the big one */}
        <circle cx="50" cy="50" r="42" fill="none" stroke="#E6C27A" strokeOpacity="0.45" strokeWidth="0.9" />

        {/* the lotus flower, centred at the top (x=50 is the exact middle) */}
        <svg x="31" y="14" width="38" height="25" viewBox="0 0 64 42">
          <path d="M32 4C27 12 24 20 24 27C24 31 27.5 34 32 34C36.5 34 40 31 40 27C40 20 37 12 32 4Z" fill={`url(#gold${uid})`} />
          <path d="M32 34C25 34 18 29 14 21C19 20 25 23 28 29" stroke={`url(#gold${uid})`} strokeWidth="2.4" strokeLinecap="round" fill={`url(#gold${uid})`} fillOpacity="0.82" />
          <path d="M32 34C39 34 46 29 50 21C45 20 39 23 36 29" stroke={`url(#gold${uid})`} strokeWidth="2.4" strokeLinecap="round" fill={`url(#gold${uid})`} fillOpacity="0.82" />
          <path d="M27 34C18 35 10 32 5 26C12 25 19 27 24 31" fill={`url(#gold${uid})`} fillOpacity="0.58" />
          <path d="M37 34C46 35 54 32 59 26C52 25 45 27 40 31" fill={`url(#gold${uid})`} fillOpacity="0.58" />
        </svg>

        {/* "SHE" - small, widely spaced, exactly centred (textAnchor middle + x=50) */}
        <text
          x="50"
          y="53"
          textAnchor="middle"
          textLength="24"
          lengthAdjust="spacing"
          fill={`url(#gold${uid})`}
          style={{ fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 700, fontSize: '10.5px' }}
        >
          SHE
        </text>

        {/* "FASHION" - bigger, also exactly centred, and forced to be 62 units wide so it always fits the circle */}
        <text
          x="50"
          y="68"
          textAnchor="middle"
          textLength="62"
          lengthAdjust="spacing"
          fill={`url(#gold${uid})`}
          style={{ fontFamily: '"Playfair Display", Georgia, serif', fontWeight: 800, fontSize: '14px' }}
        >
          FASHION
        </text>

        {/* tiny gold diamond at the bottom as a finishing touch */}
        <path d="M50 76 L52.4 79 L50 82 L47.6 79 Z" fill="#E6C27A" />
      </svg>
    </span>
  );
}
