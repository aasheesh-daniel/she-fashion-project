import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LotusSvg } from './BrandMark';

export default function CurtainReveal({ triggerKey = 0, onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
      if (onComplete) onComplete();
    }, 1050);
    return () => clearTimeout(timer);
  }, [triggerKey]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={`curtain-${triggerKey}`}
          initial={{ y: '0%' }}
          exit={{ y: '-105%', transition: { duration: 1.0, ease: [0.76, 0, 0.24, 1] } }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-crimson-deep select-none cursor-pointer"
        >
          <img
            src="/images/curtain-brocade.jpg"
            alt="She Fashion Royal Crimson Zari Curtain"
            className="absolute inset-0 w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/45" />
          <div className="absolute bottom-0 inset-x-0 h-4 bg-gradient-to-r from-zari-deep via-zari-light to-zari-deep opacity-95 shadow-[0_-6px_24px_rgba(0,0,0,0.5)]" />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="relative z-10 flex flex-col items-center text-center px-6"
          >
            <div className="w-24 h-24 rounded-full bg-crimson-deep/85 backdrop-blur-md border-2 border-zari-light/85 flex items-center justify-center shadow-[0_0_60px_rgba(230,194,122,0.5)] mb-4">
              <LotusSvg className="w-14 h-10" />
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-[0.22em] text-zari-pale drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)]">
              SHE FASHION
            </h1>
            <p className="mt-2.5 text-[11px] sm:text-xs uppercase tracking-[0.34em] text-zari-light font-semibold">
              A House of Women&apos;s Dreams • Jaipur
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
