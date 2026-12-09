import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, MessageCircle, ShoppingBag, Phone } from 'lucide-react';
import { SITE_CONFIG, getWhatsAppHref } from '../data/siteConfig';

export default function LookbookDrawer({ open, onClose, items = [], savedIds = [], onToggleSave }) {
  const savedItems = items.filter((item) => savedIds.includes(item.id));
  const listText = savedItems.map((i, idx) => `${idx + 1}. ${i.title} (${i.category})`).join('\n');
  const waHref = getWhatsAppHref(
    `Hello She Fashion Jaipur! Here is my saved Saree & Lehenga shortlist:\n${listText}\n\nPlease share availability & showroom visit timings.`
  );

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[80] bg-black/65 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 34 }}
            className="fixed right-0 top-0 bottom-0 z-[85] w-full max-w-md bg-ivory shadow-2xl flex flex-col border-l-2 border-zari/50"
          >
            <div className="px-6 py-5 bg-crimson-deep text-white border-b border-zari/45 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-zari-light" />
                <div>
                  <h3 className="font-serif text-xl font-bold text-zari-pale">Saved Lookbook</h3>
                  <p className="text-xs text-white/75">
                    {savedItems.length} {savedItems.length === 1 ? 'outfit' : 'outfits'} shortlisted
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-zari-light hover:text-crimson-deep flex items-center justify-center transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {savedItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-crimson-deep/10 flex items-center justify-center mb-4">
                    <ShoppingBag className="w-7 h-7 text-crimson" />
                  </div>
                  <p className="font-serif text-xl font-bold text-neutral-900">Your Lookbook is Empty</p>
                  <p className="mt-1.5 text-sm text-neutral-600 max-w-xs">
                    Tap the heart icon on any Saree, Bridal Lehenga, or Suit to build your personal showroom shortlist.
                  </p>
                </div>
              ) : (
                savedItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-4 p-3.5 rounded-2xl bg-white border border-zari/40 shadow-sm">
                    <img src={item.image} alt={item.title} className="w-16 h-20 rounded-xl object-cover object-top shrink-0 hd-crisp" />
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] uppercase tracking-wider text-crimson font-bold">{item.category}</p>
                      <p className="font-serif text-sm font-bold text-neutral-900 truncate">{item.title}</p>
                      <p className="text-xs text-neutral-500 truncate mt-0.5">{item.fabric}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleSave(item.id)}
                      aria-label="Remove from Lookbook"
                      className="w-8 h-8 rounded-full hover:bg-crimson/10 text-neutral-400 hover:text-crimson flex items-center justify-center transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 border-t border-zari/40 bg-ivory-warm space-y-2.5">
              {savedItems.length > 0 && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-lg transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  Send Shortlist on WhatsApp
                </a>
              )}
              <a
                href={SITE_CONFIG.phoneTelHref}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-crimson-deep hover:bg-crimson text-zari-pale text-sm font-bold border border-zari/50 transition"
              >
                <Phone className="w-4 h-4 text-zari-light" />
                Call Showroom: {SITE_CONFIG.phoneDisplay}
              </a>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
