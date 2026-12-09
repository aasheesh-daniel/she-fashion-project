import React, { useEffect, useLayoutEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  useMotionTemplate,
  useReducedMotion
} from 'framer-motion';
import { ArrowRight, RotateCcw, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { setHeroScrollDistance } from '../lib/heroLayout';

// ---------------------------------------------------------------
// HOW THIS WORKS (in simple words)
//
// 1. The strip is stuck ("fixed") to the top of the screen and is 30% of the screen tall.
// 2. The real website starts right UNDER the strip, so nothing is hidden at the start.
// 3. Whenever the person scrolls ANYWHERE on the page, we read how far they scrolled
//    and turn it into a number "p" that goes from 0 (start) to 1 (end of the story).
// 4. Everything inside the strip (photos, zoom, text) is just a function of "p".
// 5. When the story ends, the strip slides up and fades away, and the website takes the full screen.
//    Scroll back to the top and the strip comes back.
// ---------------------------------------------------------------

// the 5 chapters of the story. "at" = how far into the story (0 to 1) that chapter is fully visible.
const CHAPTERS = [
  { label: 'The Showroom', at: 0 },
  { label: 'The Weave', at: 0.3 },
  { label: 'The Zari', at: 0.51 },
  { label: 'The Drape', at: 0.71 },
  { label: 'The Heirloom', at: 0.96 }
];

// On phones the screen height changes a little when the browser toolbar hides while scrolling.
// So we remember the biggest height we have seen for the current screen width.
function useStableViewportHeight() {
  const [height, setHeight] = useState(() => (typeof window === 'undefined' ? 800 : window.innerHeight));

  useEffect(() => {
    let lastWidth = window.innerWidth;
    let biggest = window.innerHeight;

    const onResize = () => {
      if (window.innerWidth !== lastWidth) {
        // the screen was really resized or rotated, so start fresh
        lastWidth = window.innerWidth;
        biggest = window.innerHeight;
      } else if (window.innerHeight > biggest) {
        // only the phone toolbar moved, keep the bigger number
        biggest = window.innerHeight;
      }
      setHeight(biggest);
    };

    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return height;
}

// timing for ONE piece of text. [a, b, c, d] are four moments in the story (0 to 1):
//   a -> b : text fades IN        b -> c : stays visible        c -> d : fades OUT
function useBeat(p, [a, b, c, d]) {
  const opacity = useTransform(p, [a, b, c, d], [0, 1, 1, 0]);
  const y = useTransform(p, [a, b, c, d], [18, 0, 0, -18]);
  const blurPx = useTransform(p, [a, b, c, d], [6, 0, 0, 6]);
  const filter = useMotionTemplate`blur(${blurPx}px)`;
  return { opacity, y, filter };
}

// one text block of the story.
//   side   -> 'left' or 'right' of the strip
//   anchor -> 'top' (just under the navbar) or 'bottom' (just above the chapter bars)
function Beat({ motionProps, side, active, children }) {
  const isRight = side === 'right';
  return (
    <>
      {/* phones/tablets: soft dark shade under the text (laptops have the blurred side area instead) */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: motionProps.opacity }}
        className={`lg:hidden absolute inset-0 pointer-events-none bg-gradient-to-${isRight ? 'l' : 'r'} from-black/75 via-black/35 to-transparent`}
      />
      <motion.div
        style={{ opacity: motionProps.opacity, y: motionProps.y, filter: motionProps.filter }}
        className={`absolute inset-x-0 z-20 px-4 sm:px-8 lg:px-14 flex bottom-[34px] lg:bottom-[30px] lg:top-[var(--nav-zone)] lg:items-center ${
          isRight ? 'justify-end text-right' : 'justify-start text-left'
        } ${active ? 'pointer-events-auto' : 'pointer-events-none'}`}
      >
        <div className="max-w-[42rem] lg:w-[var(--side-w)] lg:max-w-none">{children}</div>
      </motion.div>
    </>
  );
}

// the thin progress bar for one chapter (the 5 bars at the bottom of the strip)
function ChapterBar({ index, label, p, active, onJump }) {
  // this bar fills up while the story is inside its chapter
  const fill = useTransform(p, [index * 0.2, (index + 1) * 0.2], [0, 1]);
  return (
    <button
      type="button"
      onClick={onJump}
      title={label}
      aria-label={`Go to chapter ${index + 1}: ${label}`}
      className="group relative flex-1 h-5 flex items-end focus:outline-none"
    >
      <span className="block w-full h-[3px] rounded-full bg-white/25 overflow-hidden group-hover:bg-white/40 transition-colors">
        <motion.span
          style={{ scaleX: fill }}
          className={`block h-full origin-left rounded-full ${
            active ? 'bg-gradient-to-r from-zari-light to-zari-pale' : 'bg-zari-light/80'
          }`}
        />
      </span>
    </button>
  );
}

// ONE showroom photo. It has two layers:
//  1) a soft blurred copy that fills the whole strip (so there are no empty bars), and
//  2) the sharp picture shown COMPLETELY (nothing cropped) in a 16:9 frame with a slow zoom.
function Scene({ src, alt, opacity, scale, x, origin, blur, eager }) {
  return (
    <motion.div style={{ opacity }} className="absolute inset-0">
      <img
        src={src}
        alt=""
        aria-hidden="true"
        decoding="async"
        loading={eager ? 'eager' : 'lazy'}
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover scale-125 blur-2xl opacity-90"
      />
      <div className="absolute inset-0 bg-black/25" />
      <div className="hero-frame-wrap">
        <motion.div style={{ filter: blur }} className="hero-frame">
          <motion.img
            src={src}
            alt={alt}
            decoding="async"
            loading={eager ? 'eager' : 'lazy'}
            draggable={false}
            style={{ scale, x, transformOrigin: origin }}
            className="w-full h-full object-cover will-change-transform select-none"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function HeroScrollStory({ onExploreTryLook, onReplayCurtain }) {
  // people who asked their device for "less motion" get a calmer version
  const reduceMotion = useReducedMotion();
  const k = reduceMotion ? 0.3 : 1; // 1 = full motion, 0.3 = gentle

  // which chapter is showing right now (0 to 4)
  const [chapter, setChapter] = useState(0);
  // true once the strip has slid away completely (we then stop it from blocking clicks)
  const [gone, setGone] = useState(false);

  // how many pixels the person has to scroll to finish the story (about 2.6 screens)
  const viewportHeight = useStableViewportHeight();
  const storyLength = Math.round(Math.min(Math.max(viewportHeight * 2.6, 1500), 3200));
  // extra pixels of scrolling used for the strip to slide away at the end
  const exitLength = 240;

  // tell the other files (jump-to-section links) how long the story is
  useLayoutEffect(() => {
    setHeroScrollDistance(storyLength);
    return () => setHeroScrollDistance(0);
  }, [storyLength]);

  // scrollY = how many pixels the page is scrolled right now (works when scrolling anywhere on the page)
  const { scrollY } = useScroll();

  // p = story progress from 0 to 1, with a soft spring so it feels smooth, not jumpy
  const rawProgress = useTransform(scrollY, [0, storyLength], [0, 1]);
  const p = useSpring(rawProgress, { stiffness: 140, damping: 30, mass: 0.35 });

  // if the page is opened already scrolled down (refresh), sync everything once
  useEffect(() => {
    scrollY.set(window.scrollY);
    setGone(window.scrollY >= storyLength + exitLength - 4);
  }, [scrollY, storyLength]);

  // update the chapter number (only re-render when it really changes)
  useMotionValueEvent(p, 'change', (v) => {
    const next = v < 0.2 ? 0 : v < 0.41 ? 1 : v < 0.61 ? 2 : v < 0.81 ? 3 : 4;
    setChapter((old) => (old === next ? old : next));
  });

  // mark the strip as "gone" after it finished sliding away
  useMotionValueEvent(scrollY, 'change', (y) => {
    const done = y >= storyLength + exitLength - 4;
    setGone((old) => (old === done ? old : done));
  });

  // the strip slides up a little and fades out after the story is over
  const panelOpacity = useTransform(scrollY, [storyLength, storyLength + exitLength], [1, 0]);
  const panelY = useTransform(scrollY, [storyLength, storyLength + exitLength], [0, -40]);

  // ------------- PHOTO 1: the wide showroom hall -------------
  const s1Opacity = useTransform(p, [0, 0.33, 0.43], [1, 1, 0]);
  const s1Scale = useTransform(p, [0, 0.43], [1, 1 + 0.2 * k]);
  const s1X = useTransform(p, [0, 0.43], ['0%', `${-1.2 * k}%`]);
  const s1BlurPx = useTransform(p, [0.28, 0.43], [0, 5 * k]);
  const s1Blur = useMotionTemplate`blur(${s1BlurPx}px)`;

  // ------------- PHOTO 2: the models standing in the hall -------------
  const s2Opacity = useTransform(p, [0.32, 0.45, 0.69, 0.8], [0, 1, 1, 0]);
  const s2Scale = useTransform(p, [0.32, 0.8], [1.03, 1.03 + 0.2 * k]);
  const s2X = useTransform(p, [0.32, 0.8], [`${1.2 * k}%`, `${-1.2 * k}%`]);
  const s2BlurPx = useTransform(p, [0.32, 0.45, 0.69, 0.8], [5 * k, 0, 0, 5 * k]);
  const s2Blur = useMotionTemplate`blur(${s2BlurPx}px)`;

  // ------------- PHOTO 3: the bridal salon with the two seated women -------------
  const s3Opacity = useTransform(p, [0.69, 0.82, 1], [0, 1, 1]);
  const s3Scale = useTransform(p, [0.69, 1], [1.02, 1.02 + 0.14 * k]);
  const s3X = useTransform(p, [0.69, 1], [`${1 * k}%`, `${-0.8 * k}%`]);
  const s3BlurPx = useTransform(p, [0.69, 0.82], [5 * k, 0]);
  const s3Blur = useMotionTemplate`blur(${s3BlurPx}px)`;

  // ------------- the 5 text blocks (when each one fades in and out) -------------
  const b1 = useBeat(p, [-0.2, -0.1, 0.14, 0.2]);
  const b2 = useBeat(p, [0.2, 0.26, 0.34, 0.4]);
  const b3 = useBeat(p, [0.4, 0.46, 0.54, 0.6]);
  const b4 = useBeat(p, [0.6, 0.66, 0.74, 0.8]);
  const b5 = useBeat(p, [0.8, 0.87, 1.5, 1.6]);

  // jump to a chapter by scrolling the page to the right place
  const jumpTo = (storyPosition) => {
    window.scrollTo({ top: Math.round(storyPosition * storyLength), behavior: 'smooth' });
  };

  return (
    <>
      {/* THE SPACER: an empty block exactly as tall as the strip.
          It pushes the real website down so the website starts right UNDER the strip. */}
      <div id="hero-spacer" aria-hidden="true" className="hero-strip-h w-full" />

      {/* THE STRIP: stuck to the top of the screen */}
      <motion.section
        id="home"
        aria-label="She Fashion Jaipur Flagship Showroom Walkthrough"
        style={{ opacity: panelOpacity, y: panelY }}
        className={`hero-strip-h fixed top-0 inset-x-0 z-[45] w-full overflow-hidden bg-obsidian border-b border-zari-light/40 shadow-[0_18px_34px_-14px_rgba(26,4,9,0.6)] ${
          gone ? 'invisible pointer-events-none' : ''
        }`}
      >
        {/* PHOTOS */}
        <Scene
          eager
          src="/images/hero-stage-1.jpg"
          alt="She Fashion Mansarovar Jaipur luxury saree and bridal lehenga showroom"
          opacity={s1Opacity}
          scale={s1Scale}
          x={s1X}
          origin="50% 55%"
          blur={s1Blur}
        />
        <Scene
          src="/images/hero-stage-2.jpg"
          alt="Designer silk sarees and royal bridal lehengas at She Fashion Jaipur"
          opacity={s2Opacity}
          scale={s2Scale}
          x={s2X}
          origin="50% 58%"
          blur={s2Blur}
        />
        <Scene
          src="/images/hero-stage-3.jpg"
          alt="Royal bridal lehenga and Banarasi silk saree lounge at She Fashion Mansarovar"
          opacity={s3Opacity}
          scale={s3Scale}
          x={s3X}
          origin="50% 80%"
          blur={s3Blur}
        />

        {/* a gentle dark layer at the very top and bottom so the navbar and the chapter bars stay readable */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black/50 via-transparent to-black/60"
        />

        {/* ======== CHAPTER 1 - bottom left ======== */}
        <Beat motionProps={b1} side="left" active={chapter === 0}>
          <p className="hero-eyebrow hidden sm:block font-bold uppercase text-zari-light mb-1.5 drop-shadow">
            SHE FASHION • ASTHA ENCLAVE, MANSAROVAR, JAIPUR
          </p>
          <h1 className="hero-title font-serif font-bold text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.8)]">
            Woven for the <span className="text-zari-light italic">Divine.</span>
          </h1>
          <p className="hero-sub hidden sm:block mt-1.5 text-white/90 max-w-[40rem] line-clamp-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            A House of Women&apos;s Dreams — Banarasi &amp; Kanjeevaram silk sarees, royal bridal lehengas and designer
            festive suits.
          </p>
          <div className="mt-2.5 sm:mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onExploreTryLook}
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 h-9 sm:h-10 rounded-full bg-crimson-bright hover:bg-crimson text-white text-[12px] sm:text-[13px] font-bold shadow-[0_8px_22px_rgba(169,16,36,0.5)] border border-zari-light/35 transition-all hover:scale-[1.03]"
            >
              Try the Look
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <Link
              to="/collection"
              className="inline-flex items-center px-4 sm:px-5 h-9 sm:h-10 rounded-full bg-black/45 hover:bg-crimson-deep/90 backdrop-blur-md text-white text-[12px] sm:text-[13px] font-semibold border border-zari-light/50 transition-all"
            >
              Explore Our Collection
            </Link>
            <a
              href={SITE_CONFIG.phoneTelHref}
              className="hidden 2xl:inline-flex items-center gap-1.5 px-4 h-10 rounded-full bg-zari-light hover:bg-zari-pale text-crimson-deep text-[13px] font-extrabold transition-all shadow-lg"
            >
              <Phone className="w-3.5 h-3.5" />
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>
        </Beat>

        {/* ======== CHAPTER 2 - bottom right ======== */}
        <Beat motionProps={b2} side="right" active={chapter === 1}>
          <p className="hero-eyebrow hidden sm:block font-bold uppercase text-zari-light mb-1.5 drop-shadow">
            HANDWOVEN • SILK • BANARASI
          </p>
          <h2 className="hero-title font-serif font-bold text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]">
            Woven by hand, <span className="text-zari-light italic">thread by thread.</span>
          </h2>
          <p className="hero-sub hidden sm:block mt-1.5 text-white/90 line-clamp-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            Banarasi, Kanjeevaram and handloom silks chosen for their weave, fall and hand finish.
          </p>
        </Beat>

        {/* ======== CHAPTER 3 - top left ======== */}
        <Beat motionProps={b3} side="left" active={chapter === 2}>
          <p className="hero-eyebrow hidden sm:block font-bold uppercase text-zari-light mb-1.5 drop-shadow">
            ZARI • ZARDOZI • GOTA-PATTI
          </p>
          <h2 className="hero-title font-serif font-bold text-zari-pale drop-shadow-[0_4px_18px_rgba(0,0,0,0.88)]">
            Gold that catches <span className="text-white italic">temple light.</span>
          </h2>
          <p className="hero-sub hidden sm:block mt-1.5 text-white/90 max-w-[40rem] line-clamp-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            Zari, zardozi and gota-patti worked so every border and motif catches the light.
          </p>
        </Beat>

        {/* ======== CHAPTER 4 - bottom right ======== */}
        <Beat motionProps={b4} side="right" active={chapter === 3}>
          <p className="hero-eyebrow hidden sm:block font-bold uppercase text-zari-light mb-1.5 drop-shadow">
            SAREES • LEHENGAS • FESTIVE SUITS
          </p>
          <h2 className="hero-title font-serif font-bold text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)]">
            Made to move <span className="text-zari-light italic">with you.</span>
          </h2>
          <p className="hero-sub hidden md:block mt-1.5 text-white/90 line-clamp-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            Luminous silk sarees, flared bridal lehengas and festive palazzo ensembles for grand celebrations.
          </p>
          <div className="mt-2.5 sm:mt-3 flex justify-end">
            <Link
              to="/collection"
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 h-9 sm:h-10 rounded-full bg-crimson-bright hover:bg-crimson text-white text-[12px] sm:text-[13px] font-bold border border-zari-light/40 shadow-xl transition-all"
            >
              Browse Sarees &amp; Lehengas
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </Beat>

        {/* ======== CHAPTER 5 - top left ======== */}
        <Beat motionProps={b5} side="left" active={chapter === 4}>
          <p className="hero-eyebrow hidden sm:block font-bold uppercase text-zari-light mb-1.5 drop-shadow">
            BRIDAL TROUSSEAU • JAIPUR
          </p>
          <h2 className="hero-title font-serif font-bold text-zari-pale drop-shadow-[0_4px_18px_rgba(0,0,0,0.88)]">
            An heirloom from <span className="text-white italic">the first fold.</span>
          </h2>
          <p className="hero-sub hidden md:block mt-1.5 text-white/90 max-w-[40rem] line-clamp-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            Wedding lehengas, heirloom Banarasi sarees and personal bridal styling in Mansarovar.
          </p>
          <div className="mt-2.5 sm:mt-3 flex flex-wrap gap-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 h-9 sm:h-10 rounded-full bg-zari-light hover:bg-zari-pale text-crimson-deep text-[12px] sm:text-[13px] font-extrabold shadow-xl transition-all"
            >
              Visit Jaipur Showroom
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/collection"
              className="hidden sm:inline-flex items-center px-5 h-10 rounded-full bg-black/45 hover:bg-crimson-deep/90 backdrop-blur-md text-white text-[13px] font-semibold border border-zari-light/50 transition-all"
            >
              View All Couture
            </Link>
          </div>
        </Beat>

        {/* BOTTOM ROW: 5 chapter bars + the "replay curtain" button */}
        <div className="absolute inset-x-0 bottom-0 z-30 flex items-end gap-1.5 px-4 sm:px-8 lg:px-14 pb-1.5">
          {CHAPTERS.map((c, i) => (
            <ChapterBar
              key={c.label}
              index={i}
              label={c.label}
              p={p}
              active={chapter === i}
              onJump={() => jumpTo(c.at)}
            />
          ))}
          <button
            type="button"
            onClick={onReplayCurtain}
            title="Replay the curtain reveal"
            aria-label="Replay the curtain reveal"
            className="ml-1.5 -mb-0.5 w-6 h-6 shrink-0 rounded-full bg-crimson-deep/90 hover:bg-crimson-bright border border-zari-light/40 text-zari-pale flex items-center justify-center transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>
      </motion.section>
    </>
  );
}
