export const SITE_CONFIG = {
  brandName: 'SHE FASHION',
  brandSubtitle: "A House of Women's Dreams",
  tagline: "Jaipur's Grand Destination for Designer Sarees, Bridal Lehengas & Festive Suits",
  phoneRaw: '08005796031',
  phoneDisplay: '08005796031',
  phoneTelHref: 'tel:08005796031',
  whatsappNumber: '918005796031',
  email: 'shefashionjaipur@gmail.com',
  instagramHandle: '@she__fashion_jaipur',
  instagramUrl: 'https://www.instagram.com/she__fashion_jaipur?evlk=MXZ2aXR6bHNodmRpaw==',
  facebookUrl: 'https://www.facebook.com/share/1DyJ7Z2y68/',
  address:
    '52/210, Astha Enclave, Main, Padmani VT Rd, Ward 27, Mansarovar Sector 5, Mansarovar, Jaipur, Rajasthan 302020, India',
  shortAddress: '52/210, Astha Enclave, Padmani VT Rd, Mansarovar Sector 5, Jaipur',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=She+Fashion+52%2F210+Astha+Enclave+Padmani+VT+Rd+Mansarovar+Sector+5+Jaipur+Rajasthan+302020',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=52/210,%20Astha%20Enclave,%20Padmani%20VT%20Rd,%20Mansarovar%20Sector%205,%20Jaipur,%20Rajasthan%20302020&t=&z=16&ie=UTF8&iwloc=&output=embed',
  shopImage: '/images/shop-front.jpg',
  hours: 'Monday – Sunday: 10:30 AM – 9:30 PM',
  about: {
    eyebrow: 'SHE FASHION • MANSAROVAR, JAIPUR',
    headlineMain: "A House of Women's Dreams.",
    headlineAccent: 'Exquisite Sarees & Bridal Lehengas.',
    lead: 'Located at 52/210, Astha Enclave on Main Padmani VT Road in Mansarovar, Jaipur, She Fashion brings together an extraordinary collection of bridal lehengas, Banarasi and Kanjeevaram silk sarees, designer party wear sarees, festive suits, and contemporary Indo-Western silhouettes.',
    story:
      'Whether you are curating a royal wedding trousseau, selecting a statement bridal lehenga in Jaipur, or looking for timeless silk and organza sarees for family celebrations, our curated showroom offers unmatched variety in rich zari borders, vibrant Rajasthani hues, and flattering tailored drapes for every generation.',
    highlights: [
      { value: 'Sarees', label: 'Grand Collection of Silk, Organza & Designer Sarees' },
      { value: 'Lehengas', label: 'Royal Bridal, Sangeet & Reception Lehenga Couture' },
      { value: 'Suits & Sets', label: 'Festive Shararas, Palazzos & Indo-Western Ensembles' }
    ]
  }
};

export function getWhatsAppHref(customMessage) {
  const msg =
    customMessage ||
    'Hello She Fashion Jaipur! I saw your website and would like to explore your latest Saree, Bridal Lehenga, and Suit collection.';
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}
