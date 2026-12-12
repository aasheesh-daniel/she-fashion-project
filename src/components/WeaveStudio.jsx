import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, Sparkles, MessageCircle } from 'lucide-react';
import { WEAVE_SWATCHES } from '../data/initialCollection';
import { getWhatsAppHref } from '../data/siteConfig';
import { SareeCornerFiligree } from './SareeDecor';

export default function WeaveStudio() {
  const [selected, setSelected] = useState([]);
  const [hovered, setHovered] = useState(null);
  const canvasRef = useRef(null);
  const selectedRef = useRef(selected);

  useEffect(() => {
    selectedRef.current = selected;
  }, [selected]);

  const toggleSwatch = (swatch) => {
    setSelected((prev) => {
      if (prev.some((s) => s.id === swatch.id)) return prev.filter((s) => s.id !== swatch.id);
      if (prev.length >= 3) return [prev[1], prev[2], swatch];
      return [...prev, swatch];
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let rafId;
    let t = 0;
    let braidFactor = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, rect.width * dpr);
      canvas.height = Math.max(1, rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawRibbon = (w, h, swatch, index, total, braid, time) => {
      const steps = 90;
      const baseMidY = h * 0.52;
      const spreadOffset = total === 1 ? 0 : (index - (total - 1) / 2) * (62 * (1 - braid * 0.78));
      const thickness = 28 + (index === 1 ? 4 : 0);

      const topPts = [];
      const botPts = [];

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const x = u * w;
        const mainWave = Math.sin(u * Math.PI * 2.4 + time * 1.15 + index * 1.15) * (38 + braid * 14);
        const twistWave = Math.sin(u * Math.PI * 5.2 - time * 1.9 + (index * Math.PI * 2) / 3) * (12 + braid * 22);
        const ribbonWidth = thickness * (0.72 + 0.35 * Math.cos(u * Math.PI * 4.0 + time * 1.5 + index));
        const cy = baseMidY + spreadOffset + mainWave * (0.7 + braid * 0.3) + twistWave;
        topPts.push({ x, y: cy - ribbonWidth / 2 });
        botPts.push({ x, y: cy + ribbonWidth / 2 });
      }

      const grad = ctx.createLinearGradient(0, baseMidY - 90, w, baseMidY + 90);
      grad.addColorStop(0, swatch.primary);
      grad.addColorStop(0.32, swatch.secondary);
      grad.addColorStop(0.55, swatch.primary);
      grad.addColorStop(0.82, swatch.secondary);
      grad.addColorStop(1, swatch.primary);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(topPts[0].x, topPts[0].y);
      for (let i = 1; i < topPts.length; i++) ctx.lineTo(topPts[i].x, topPts[i].y);
      for (let i = botPts.length - 1; i >= 0; i--) ctx.lineTo(botPts[i].x, botPts[i].y);
      ctx.closePath();

      ctx.shadowColor = 'rgba(90, 7, 18, 0.22)';
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 8;
      ctx.fillStyle = grad;
      ctx.globalAlpha = 0.93;
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = swatch.secondary;
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.moveTo(topPts[0].x, topPts[0].y + 2);
      for (let i = 1; i < topPts.length; i++) ctx.lineTo(topPts[i].x, topPts[i].y + 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(botPts[0].x, botPts[0].y - 2);
      for (let i = 1; i < botPts.length; i++) ctx.lineTo(botPts[i].x, botPts[i].y - 2);
      ctx.stroke();

      ctx.globalAlpha = 0.24;
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 1;
      for (let i = 2; i < topPts.length - 2; i += 3) {
        ctx.beginPath();
        ctx.moveTo(topPts[i].x, topPts[i].y);
        ctx.lineTo(botPts[i + 1].x, botPts[i + 1].y);
        ctx.stroke();
      }
      ctx.restore();
    };

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const picks = selectedRef.current;
      const targetBraid = picks.length === 3 ? 1 : 0;
      braidFactor += (targetBraid - braidFactor) * 0.045;
      t += 0.016;

      if (picks.length === 0) {
        drawRibbon(w, h, { primary: '#8B0D1D', secondary: '#E6C27A' }, 0, 1, 0, t * 0.75);
      } else {
        picks.forEach((sw, idx) => drawRibbon(w, h, sw, idx, picks.length, braidFactor, t));
      }
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const isWoven = selected.length === 3;
  const customWaHref = getWhatsAppHref(
    `Hello She Fashion Jaipur! I blended a custom 3-tone Saree/Lehenga palette on your website: ${selected.map((s) => s.name).join(' + ')}. Could you show matching sarees & lehengas?`
  );

  return (
    <section id="weave" className="relative py-20 sm:py-24 bg-ivory-warm overflow-hidden border-t border-zari/35">
      <div className="relative max-w-[1400px] mx-auto px-5 sm:px-10">
        <div className="relative min-h-[500px] sm:min-h-[540px] rounded-[34px] bg-gradient-to-b from-ivory via-white to-ivory-warm border-2 border-zari/55 shadow-[0_24px_65px_rgba(90,7,18,0.12)] overflow-hidden flex flex-col justify-between p-6 sm:p-10">
          <SareeCornerFiligree position="tl" />
          <SareeCornerFiligree position="tr" />
          <SareeCornerFiligree position="bl" />
          <SareeCornerFiligree position="br" />

          <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-crimson-deep text-zari-pale text-[11px] font-bold uppercase tracking-[0.24em] border border-zari/50">
              <Sparkles className="w-3.5 h-3.5 text-zari-light" />
              INTERACTIVE SAREE WEAVE STUDIO
            </span>

            <div className="flex items-center gap-2.5">
              {selected.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelected([])}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-ivory border border-zari/50 text-xs font-bold text-crimson-deep transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset
                </button>
              )}
              {selected.length > 0 ? (
                <a
                  href={customWaHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-crimson-deep hover:bg-crimson text-zari-pale text-xs sm:text-sm font-bold shadow-md border border-zari/50 transition"
                >
                  <MessageCircle className="w-4 h-4 text-zari-light" />
                  Send Palette on WhatsApp
                </a>
              ) : (
                <span className="px-4 py-2 rounded-full bg-ivory border border-zari/40 text-xs font-semibold text-neutral-500">
                  Pick 3 Silks to Weave
                </span>
              )}
            </div>
          </div>

          <div className="relative z-10 text-center my-auto py-10 pointer-events-none">
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-neutral-900 drop-shadow-[0_2px_20px_rgba(255,255,255,0.95)]">
              Three silks, <span className="text-crimson italic">one weave.</span>
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm font-bold uppercase tracking-[0.24em] text-neutral-700 bg-white/75 backdrop-blur-sm inline-block px-4 py-1 rounded-full">
              {isWoven ? (
                <span className="text-crimson">Woven as one — Custom Saree &amp; Lehenga Palette Ready</span>
              ) : hovered ? (
                hovered.name
              ) : (
                'Select up to 3 silk tones below to watch them weave together'
              )}
            </p>
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="bg-white/90 backdrop-blur-md rounded-2xl border border-zari/45 px-5 py-3.5 min-w-[250px] shadow-md">
              {[0, 1, 2].map((slot) => {
                const pick = selected[slot];
                return (
                  <div key={slot} className="flex items-center gap-2.5 py-1 text-xs">
                    <span className="font-extrabold text-crimson w-4">{slot + 1}.</span>
                    {pick ? (
                      <span
                        className="w-4 h-4 rounded-full border border-white shadow-sm shrink-0"
                        style={{ background: `linear-gradient(135deg, ${pick.primary}, ${pick.secondary})` }}
                      />
                    ) : (
                      <span className="w-4 h-4 rounded-full border border-dashed border-zari shrink-0" />
                    )}
                    <span className={pick ? 'font-bold text-neutral-900' : 'text-neutral-400'}>
                      {pick ? pick.name : 'Choose a silk tone...'}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col items-center lg:items-end gap-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-crimson-deep">
                {isWoven ? 'Woven as one ✦ Tap any swatch to remix' : 'Choose a silk to weave it in'}
              </span>
              <div className="flex flex-wrap items-center justify-center gap-2.5 bg-crimson-deep/95 backdrop-blur-md px-5 py-3 rounded-full border border-zari-light/50 shadow-xl">
                {WEAVE_SWATCHES.map((swatch) => {
                  const isPicked = selected.some((s) => s.id === swatch.id);
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => toggleSwatch(swatch)}
                      onMouseEnter={() => setHovered(swatch)}
                      onMouseLeave={() => setHovered(null)}
                      title={swatch.name}
                      aria-label={swatch.name}
                      className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full transition-all duration-200 border-2 ${
                        isPicked
                          ? 'scale-110 ring-2 ring-zari-light ring-offset-2 ring-offset-crimson-deep border-white shadow-md'
                          : 'border-zari-pale/60 hover:scale-110 shadow-sm'
                      }`}
                      style={{
                        background: `radial-gradient(circle at 30% 30%, ${swatch.secondary} 0%, ${swatch.primary} 65%)`
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
