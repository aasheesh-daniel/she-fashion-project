import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Clock,
  Send,
  CheckCircle2,
  MessageCircle,
  Navigation,
  Sparkles,
  Instagram,
  Facebook
} from 'lucide-react';
import { useSEO } from '../lib/useSEO';
import { SITE_CONFIG, getWhatsAppHref } from '../data/siteConfig';
import { submitEnquiry } from '../lib/api';
import { SareeTempleBorder, SareeCornerFiligree, ZariMedallionDivider } from '../components/SareeDecor';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    occasion: 'Bridal Lehenga & Wedding Trousseau',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useSEO({
    title: 'Contact She Fashion Jaipur | Astha Enclave, Mansarovar Sector 5 • Call 08005796031',
    description:
      'Visit She Fashion at 52/210, Astha Enclave, Main, Padmani VT Rd, Ward 27, Mansarovar Sector 5, Jaipur, Rajasthan 302020. Call or WhatsApp 08005796031 for Bridal Lehengas, Silk Sarees & Designer Suits.',
    keywords:
      'She Fashion contact number 08005796031, She Fashion address Astha Enclave Mansarovar, Padmani VT Road saree shop Jaipur, bridal lehenga shop directions Jaipur',
    path: '/contact'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSubmitting(true);
    await submitEnquiry(form);
    setSubmitting(false);
    setSubmitted(true);
    setForm({
      name: '',
      phone: '',
      email: '',
      occasion: 'Bridal Lehenga & Wedding Trousseau',
      message: ''
    });
  };

  return (
    <div className="bg-silk-buta">
      {/* Ornate Deep Crimson Page Banner */}
      <section className="relative bg-crimson-brocade text-white pt-32 pb-16 overflow-hidden">
        <SareeCornerFiligree position="tl" light />
        <SareeCornerFiligree position="tr" light />
        <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-10 text-center">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-crimson-deep/90 border border-zari-light/50 text-[11px] font-bold uppercase tracking-[0.26em] text-zari-pale mb-4">
            <Sparkles className="w-3.5 h-3.5 text-zari-light" />
            VISIT OUR JAIPUR FLAGSHIP SHOWROOM
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-white leading-tight">
            Contact <span className="text-zari-light italic">She Fashion</span>
          </h1>
          <p className="mt-4 text-sm sm:text-base lg:text-lg text-white/85 max-w-2xl mx-auto leading-relaxed">
            Experience Jaipur&apos;s grand collection of Sarees, Bridal Lehengas, and Designer Suits at Astha Enclave,
            Mansarovar. Tap below to call us directly or start a WhatsApp chat instantly.
          </p>

          {/* Direct One-Tap Call & WhatsApp Hero Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <a
              href={SITE_CONFIG.phoneTelHref}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-zari-light hover:bg-zari-pale text-crimson-deep text-sm sm:text-base font-extrabold shadow-[0_12px_32px_rgba(0,0,0,0.35)] transition hover:scale-[1.03]"
            >
              <Phone className="w-5 h-5" />
              Call Now: {SITE_CONFIG.phoneDisplay}
            </a>
            <a
              href={getWhatsAppHref()}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm sm:text-base font-bold shadow-[0_12px_32px_rgba(0,0,0,0.35)] transition hover:scale-[1.03]"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Instagram & Facebook icons with links */}
          <div className="mt-4 flex items-center justify-center gap-3">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="She Fashion Jaipur on Instagram"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-white text-sm font-bold shadow-lg ring-1 ring-white/25 transition hover:scale-[1.03] bg-gradient-to-tr from-[#FEDA75] via-[#D62976] to-[#4F5BD5]"
            >
              <Instagram className="w-5 h-5" />
              Instagram
            </a>
            <a
              href={SITE_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="She Fashion Jaipur on Facebook"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-white text-sm font-bold shadow-lg ring-1 ring-white/25 transition hover:scale-[1.03] bg-[#1877F2] hover:bg-[#1465d6]"
            >
              <Facebook className="w-5 h-5" />
              Facebook
            </a>
          </div>
        </div>
      </section>
      <SareeTempleBorder />

      {/* DECORATIVE FLAGSHIP STOREFRONT PHOTO SHOWCASE (Uploaded Image 4) */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
          <div className="relative rounded-[36px] bg-crimson-brocade p-5 sm:p-8 lg:p-10 border-2 border-zari/65 shadow-[0_28px_70px_rgba(64,6,14,0.28)] overflow-hidden">
            <SareeCornerFiligree position="tl" light />
            <SareeCornerFiligree position="tr" light />
            <SareeCornerFiligree position="bl" light />
            <SareeCornerFiligree position="br" light />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left: Decoratively Framed Real She Fashion Astha Enclave Store Photo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-7"
              >
                <div className="relative p-2.5 rounded-[28px] bg-gradient-to-br from-zari-light via-zari-deep to-zari-pale shadow-[0_20px_55px_rgba(0,0,0,0.5)]">
                  <div className="relative rounded-[22px] overflow-hidden border-2 border-crimson-deep bg-obsidian">
                    <img
                      src={SITE_CONFIG.shopImage}
                      alt="She Fashion Showroom Exterior at 52/210 Astha Enclave, Padmani VT Rd, Mansarovar Sector 5, Jaipur"
                      className="w-full h-auto object-cover hd-crisp"
                    />
                    <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:right-auto px-4 py-2 rounded-full bg-crimson-deep/90 backdrop-blur-md border border-zari-light/60 text-zari-pale text-xs font-bold shadow-lg inline-flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-zari-light shrink-0" />
                      Astha Enclave • Main Padmani VT Rd, Mansarovar
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right: Complete Address, Hours, Direct Call & Directions */}
              <div className="lg:col-span-5 text-white space-y-5">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.26em] text-zari-light font-bold">
                    ASTHA ENCLAVE FLAGSHIP
                  </p>
                  <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-bold text-zari-pale leading-tight">
                    Welcome to She Fashion, Mansarovar
                  </h2>
                  <p className="mt-2 text-sm text-white/80">
                    Walk in anytime with family and friends to explore our full Saree, Bridal Lehenga, and Suit floors.
                  </p>
                </div>

                <div className="space-y-3.5">
                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-white/10 border border-zari-light/30">
                    <MapPin className="w-5 h-5 text-zari-light shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-zari-light">Full Showroom Address</p>
                      <p className="text-sm font-semibold text-white mt-1 leading-relaxed">
                        She Fashion is located at {SITE_CONFIG.address}
                      </p>
                    </div>
                  </div>

                  <a
                    href={SITE_CONFIG.phoneTelHref}
                    className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-zari-light/30 transition"
                  >
                    <Phone className="w-5 h-5 text-zari-light shrink-0" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-zari-light">Tap to Call Showroom</p>
                      <p className="text-base font-extrabold text-zari-pale mt-0.5">{SITE_CONFIG.phoneDisplay}</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/10 border border-zari-light/30">
                    <Clock className="w-5 h-5 text-zari-light shrink-0" />
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-zari-light">Opening Hours</p>
                      <p className="text-sm font-semibold text-white mt-0.5">{SITE_CONFIG.hours}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={SITE_CONFIG.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-zari-light hover:bg-zari-pale text-crimson-deep text-xs sm:text-sm font-extrabold shadow-lg transition"
                  >
                    <Navigation className="w-4 h-4" />
                    Open in Google Maps
                  </a>
                  <a
                    href={getWhatsAppHref()}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold shadow-lg transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Us
                  </a>
                  <a href={SITE_CONFIG.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-white text-sm font-bold shadow-lg ring-1 ring-white/25 transition hover:scale-[1.03] bg-gradient-to-tr from-[#FEDA75] via-[#D62976] to-[#4F5BD5]">
                    <Instagram className="w-4 h-4" />
                    Instagram
                  </a>
                  <a href={SITE_CONFIG.facebookUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-white text-sm font-bold shadow-lg ring-1 ring-white/25 transition hover:scale-[1.03] bg-[#1877F2] hover:bg-[#1465d6]">
                    <Facebook className="w-4 h-4" />
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Google Map + Styling Enquiry Form */}
      <section className="pb-24">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
          <ZariMedallionDivider label="BOOK A STYLING VISIT OR SEND A MESSAGE" />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Embedded Map */}
            <div className="lg:col-span-5 rounded-[30px] overflow-hidden border-2 border-zari/50 shadow-lg bg-white min-h-[380px]">
              <iframe
                title="She Fashion Mansarovar Jaipur Google Map"
                src={SITE_CONFIG.mapsEmbedUrl}
                className="w-full h-full min-h-[420px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-7 bg-white rounded-[30px] border-2 border-zari/50 p-7 sm:p-10 shadow-lg">
              {submitted ? (
                <div className="py-14 text-center">
                  <CheckCircle2 className="w-14 h-14 text-crimson mx-auto mb-4" />
                  <h3 className="font-serif text-3xl font-bold text-neutral-900">Enquiry Sent Successfully</h3>
                  <p className="mt-2 text-sm text-neutral-600 max-w-md mx-auto">
                    Thank you for contacting She Fashion Jaipur. Our showroom team will call or WhatsApp you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-6 py-2.5 rounded-full bg-crimson-deep text-zari-pale text-xs font-bold hover:bg-crimson transition"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-900">
                      Send Your Enquiry
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                      Tell us what sarees, bridal lehengas, or festive suits you are looking for — your request goes
                      straight to the She Fashion team.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g., Priya Rathore"
                        className="w-full px-4 py-3 rounded-xl bg-ivory border border-zari/45 text-sm focus:outline-none focus:border-crimson transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="e.g., 98290 XXXXX"
                        className="w-full px-4 py-3 rounded-xl bg-ivory border border-zari/45 text-sm focus:outline-none focus:border-crimson transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-ivory border border-zari/45 text-sm focus:outline-none focus:border-crimson transition"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                        Looking For
                      </label>
                      <select
                        value={form.occasion}
                        onChange={(e) => setForm({ ...form, occasion: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-ivory border border-zari/45 text-sm focus:outline-none focus:border-crimson transition"
                      >
                        <option>Bridal Lehenga &amp; Wedding Trousseau</option>
                        <option>Banarasi &amp; Silk Sarees</option>
                        <option>Designer Party Wear Sarees</option>
                        <option>Festive Suits &amp; Shararas</option>
                        <option>Indo-Western &amp; Reception Gown</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                      Message / Preferred Visit Date
                    </label>
                    <textarea
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Share your preferred colors, wedding date, or outfits you loved on our website..."
                      className="w-full px-4 py-3 rounded-xl bg-ivory border border-zari/45 text-sm focus:outline-none focus:border-crimson transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-crimson-deep hover:bg-crimson text-zari-pale text-sm font-bold border border-zari/50 shadow-lg transition disabled:opacity-60"
                  >
                    <Send className="w-4 h-4 text-zari-light" />
                    {submitting ? 'Sending...' : 'Request Showroom Visit'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
