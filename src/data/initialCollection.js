export const CATEGORIES = [
  'All Pieces',
  'Bridal Lehengas',
  'Designer Sarees',
  'Festive Suits',
  'Indo-Western',
  'Evening Gowns'
];

export const INITIAL_COLLECTION = [
  {
    id: 'sf-01',
    title: 'Gulabi Gota-Patti Festive Palazzo Suit',
    caption:
      'Blush-rose festive designer suit from She Fashion Jaipur featuring intricate gota-patti and resham embroidery, wide flared palazzo trousers, and a delicate silk organza dupatta — ideal for weddings, mehendi, and festive gatherings in Jaipur.',
    category: 'Festive Suits',
    mood: 'Blush Atelier',
    fabric: 'Silk Organza & Fine Resham Embroidery',
    accent: '#9E2A4B',
    colors: ['#E89AAE', '#C9973E', '#5A0712'],
    image: '/images/1.jpeg',
    featured: true,
    bridal: false,
    styling: [
      { item: 'Embroidered Blush Kurta & Flared Palazzo', detail: 'Rich neckline embroidery with antique gold edging' },
      { item: 'Silk Organza Gota-Patti Dupatta', detail: 'Featherlight festive drape with scalloped zari trim' },
      { item: 'Kundan & Pearl Chandbali Earrings', detail: 'Classic Jaipur royal jewelry pairing' },
      { item: 'Embroidered Ivory Festive Juttis', detail: 'Comfortable wedding-ready finish' }
    ]
  },
  {
    id: 'sf-02',
    title: 'Jamun Royal Zardozi Lehenga Choli',
    caption:
      'Deep royal plum designer lehenga choli crafted in flowing pure georgette with ornate silver-gold zardozi floral motifs and a tasseled dupatta — a standout sangeet and cocktail lehenga at She Fashion, Mansarovar.',
    category: 'Bridal Lehengas',
    mood: 'Royal Plum',
    fabric: 'Pure Silk Georgette & Zardozi Work',
    accent: '#5B1B42',
    colors: ['#4C1637', '#E6C27A', '#8A3365'],
    image: '/images/2.jpeg',
    featured: true,
    bridal: true,
    styling: [
      { item: 'Zardozi Embroidered Royal Plum Choli', detail: 'Intricate metallic floral bodice detailing' },
      { item: 'Full-Flare Georgette Lehenga Skirt', detail: 'Graceful movement for sangeet & wedding nights' },
      { item: 'Tasseled Sheer Georgette Dupatta', detail: 'Delicate embroidered border finishing' }
    ]
  },
  {
    id: 'sf-03',
    title: 'Sindoor Rani Embroidered Jacket-Palazzo Set',
    caption:
      'Vibrant crimson-rani Indo-Western palazzo set paired with a richly embroidered sheer jacket shrug and scalloped blouse — curated at She Fashion Jaipur for modern brides, bridesmaids, and reception celebrations.',
    category: 'Indo-Western',
    mood: 'Sindoor Rani',
    fabric: 'Fluid Georgette & Fine Threadwork',
    accent: '#A91024',
    colors: ['#A91024', '#F6E7C8', '#5A0712'],
    image: '/images/3.jpeg',
    featured: true,
    bridal: false,
    styling: [
      { item: 'Crimson Embroidered Sheer Jacket Shrug', detail: 'Statement floral shoulder & lapel motif' },
      { item: 'High-Waist Flared Palazzo & Crop Choli', detail: 'Elongating modern silhouette' },
      { item: 'Jaipur Antique Choker Set', detail: 'Regal festive statement finish' }
    ]
  },
  {
    id: 'sf-04',
    title: 'Noor Champagne Tissue Cape Palazzo Set',
    caption:
      'Luminous champagne-ivory raw-silk palazzo ensemble accented with a sculpted pearl-zari blouse and dusty-mauve scalloped tissue cape — luxury reception and engagement couture available exclusively at She Fashion, Jaipur.',
    category: 'Indo-Western',
    mood: 'Champagne Cape',
    fabric: 'Raw Silk & Embroidered Tissue Organza',
    accent: '#8E6271',
    colors: ['#EFE3D0', '#B3939E', '#C9973E'],
    image: '/images/4.jpeg',
    featured: true,
    bridal: true,
    styling: [
      { item: 'Dusty Mauve Scalloped Organza Cape', detail: 'Delicate beaded floral cascade' },
      { item: 'Sculpted Pearl & Zari Corset Blouse', detail: 'Refined sweetheart neckline' },
      { item: 'Ivory Raw-Silk Flared Palazzo', detail: 'Flowing ceremonial drape' }
    ]
  },
  {
    id: 'sf-05',
    title: 'Kesar Terracotta Floral Kurta Palazzo Set',
    caption:
      'Warm terracotta-rust ethnic kurta palazzo set illuminated with delicate ivory floral embroidery and scalloped hemline — effortless festive and daytime wedding wear from She Fashion, Astha Enclave, Jaipur.',
    category: 'Festive Suits',
    mood: 'Terracotta Earth',
    fabric: 'Modal Silk & Ivory Resham Thread',
    accent: '#A94127',
    colors: ['#A94127', '#FAF5EE', '#C9973E'],
    image: '/images/5.jpeg',
    featured: false,
    bridal: false
  },
  {
    id: 'sf-06',
    title: 'Meher Pearl-Ivory Antique Zari Sharara Suit',
    caption:
      'Graceful pearl-ivory sharara suit detailed with antique bronze zari embroidery and a saree-style zari border dupatta — a timeless Rajasthani sangeet and festive mehendi ensemble at She Fashion, Jaipur.',
    category: 'Festive Suits',
    mood: 'Pearl Zari',
    fabric: 'Chanderi Silk Tissue & Antique Zari',
    accent: '#8C6A47',
    colors: ['#E8DFD1', '#7A543E', '#C9973E'],
    image: '/images/6.jpeg',
    featured: true,
    bridal: false
  },
  {
    id: 'sf-07',
    title: 'Aarzoo Rose-Gold Sequined Bridal & Reception Lehenga Choli',
    caption:
      'Runway-inspired rose-gold sequined bridal and reception lehenga featuring intricate shimmer embroidery, a sculpted couture blouse, and a fluid pre-pleated saree-style drape dupatta — available at She Fashion Mansarovar, Jaipur.',
    category: 'Bridal Lehengas',
    mood: 'Rose Shimmer',
    fabric: 'Embroidered Couture Tulle & Silk Satin',
    accent: '#A97864',
    colors: ['#D4B1A1', '#F0DDD3', '#8E6251'],
    image: '/images/7.jpeg',
    featured: true,
    bridal: true
  },
  {
    id: 'sf-08',
    title: 'Rajwada Ivory & Gold Royal Bridal Lehenga Choli',
    caption:
      'Majestic Jaipur palace-inspired ivory and antique gold bridal lehenga with full-sleeve zardozi and pearl embroidery, paired with a double dupatta drape — signature wedding trousseau couture at She Fashion, Jaipur.',
    category: 'Bridal Lehengas',
    mood: 'Royal Ivory',
    fabric: 'Silk Brocade, Dabka Zardozi & Pearls',
    accent: '#9E793D',
    colors: ['#E7D6B9', '#C9973E', '#5A0712'],
    image: '/images/8.jpeg',
    featured: true,
    bridal: true
  },
  {
    id: 'sf-09',
    title: 'Aurelia Champagne Zari Tulle Saree Gown',
    caption:
      'Ethereal champagne-gold embroidered reception gown designed with dramatic flowing zari tulle drapes inspired by classic royal sarees — crafted for grand receptions and cocktail evenings at She Fashion, Jaipur.',
    category: 'Evening Gowns',
    mood: 'Golden Ethereal',
    fabric: 'Embroidered Silk Net & Antique Zari Tulle',
    accent: '#856F3F',
    colors: ['#B8A377', '#E6D6B3', '#5A0712'],
    image: '/images/9.jpeg',
    featured: true,
    bridal: true
  }
];

export const WEAVE_SWATCHES = [
  { id: 'w1', name: 'Kanchipuram Crimson Zari', primary: '#8B0D1D', secondary: '#E6C27A' },
  { id: 'w2', name: 'Banarasi Ivory Gold Buta', primary: '#F1E5CE', secondary: '#C9973E' },
  { id: 'w3', name: 'Jamun Royal Plum Silk', primary: '#5B1B42', secondary: '#E6C27A' },
  { id: 'w4', name: 'Gulab Rose Organza Saree', primary: '#DF7F97', secondary: '#F5D59B' },
  { id: 'w5', name: 'Sindoor Bridal Vermilion', primary: '#A91024', secondary: '#F6E7C8' },
  { id: 'w6', name: 'Temple Gold Zari Border', primary: '#C9973E', secondary: '#5A0712' },
  { id: 'w7', name: 'Jaipur Bandhani Terracotta', primary: '#B84A2C', secondary: '#F7E7CE' },
  { id: 'w8', name: 'Emerald Bridal Velvet', primary: '#0F6B52', secondary: '#E6C27A' },
  { id: 'w9', name: 'Royal Peacock Silk', primary: '#1A4B7C', secondary: '#E8C988' },
  { id: 'w10', name: 'Champagne Tissue Pallu', primary: '#B08F9B', secondary: '#F3E5D0' },
  { id: 'w11', name: 'Obsidian Banarasi Brocade', primary: '#211517', secondary: '#D9A74A' }
];
