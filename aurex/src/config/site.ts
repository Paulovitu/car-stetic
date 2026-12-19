/**
 * CENTRAL SITE CONFIG — edit this file to re-brand the site for another client.
 * Everything marked [PLACEHOLDER] must be replaced by the business owner.
 * Colors live in src/styles/index.css (CSS variables).
 */

export const brand = {
  name: 'AUREX',
  fullName: 'AUREX AUTO DETAILING',
  slogan: 'EXCELLENCE IN EVERY DETAIL.',
  positioning: 'Premium Automotive Care',
  description:
    'Premium automotive detailing designed to restore, protect and elevate every detail of your vehicle.',
};

export const contact = {
  // [PLACEHOLDER] — replace with real business data.
  phone: '(000) 000-0000',
  phoneHref: 'tel:+10000000000',
  email: 'hello@example.com',
  address: '[Business address — to be provided]',
  hours: '[Business hours — to be provided]',
};

/** Leave `url` empty to hide a network. */
export const socials = [
  { label: 'Instagram', url: '' },
  { label: 'Facebook', url: '' },
  { label: 'TikTok', url: '' },
  { label: 'YouTube', url: '' },
];

export const nav = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Packages', href: '#packages' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

/**
 * Images. Default files are generated placeholders (public/images/*.svg).
 * Replace with real photography (jpg/webp) and update the paths below.
 * Recommended: hero 2400x1350, others 1600px wide, webp, < 250 KB each.
 */
/**
 * DEMO PHOTOS: free-license stock photos from Unsplash (hotlinked from their CDN).
 * Swap each `id` for a client photo, or replace `src` with a local file (e.g. '/images/hero.jpg').
 * `fallback` is a local placeholder used if the remote image cannot load.
 */
const unsplash = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75&w=${w}`;
const photo = (id: string, fallback: string, alt: string, w = 1600) => ({ src: unsplash(id, w), fallback, alt });

export const images = {
  hero: photo('1608506436795-af65d01305bf', '/images/hero.svg', 'Black Porsche 911 parked in a dark garage', 2200),
  about: photo('1708805282706-f44730b7e527', '/images/about.svg', 'Detailer waxing a car in a garage', 1200),
  interior: photo('1761040100341-6aeeda55d58c', '/images/interior.svg', 'Modern car interior with leather seats and carbon fiber trim', 1000),
  exterior: photo('1761312834150-4beefff097a7', '/images/exterior.svg', 'Black car covered in soap suds during a wash', 1000),
  ceramic: photo('1628519592419-bf288f08cef5', '/images/ceramic.svg', 'Matte black sports car with rain droplets beading on the paint', 1000),
};

/** Before/after demo: the "before" layer is the same photo with a dull, dusty effect. Replace with two real photos later. */
export const beforeAfter = {
  image: photo('1506610654-064fbba4780c', '/images/g1.svg', 'Black coupe on a concrete road', 1800),
  notice: 'Demonstration only: stock photo with a simulated “before” effect. Replace with real before/after photos from the business.',
};

export const services = [
  {
    id: 'interior',
    title: 'Interior Detailing',
    text: 'Deep interior cleaning, leather care and detailed cabin restoration.',
    image: images.interior,
  },
  {
    id: 'exterior',
    title: 'Exterior Detailing',
    text: 'Premium exterior wash, paint enhancement and professional finishing.',
    image: images.exterior,
  },
  {
    id: 'ceramic',
    title: 'Ceramic Coating',
    text: 'Advanced paint protection and long-lasting gloss.',
    image: images.ceramic,
  },
];

/** `price` is "QUOTE BASED" by default. Replace with a real value (e.g. "From $199") when available. */
export const packages = [
  {
    id: 'essential',
    name: 'Essential Detail',
    tagline: 'A refined reset for your daily driver.',
    price: 'QUOTE BASED',
    featured: false,
    features: ['Exterior hand wash & dry', 'Wheel & tire cleaning', 'Interior vacuum & wipe-down', 'Glass cleaning inside & out'],
  },
  {
    id: 'premium',
    name: 'Premium Detail',
    tagline: 'Complete care, inside and out.',
    price: 'QUOTE BASED',
    featured: true,
    features: [
      'Everything in Essential',
      'Deep interior cleaning',
      'Leather cleaning & conditioning',
      'Paint decontamination',
      'Gloss enhancement & sealant',
    ],
  },
  {
    id: 'ultimate',
    name: 'Ultimate Protection',
    tagline: 'Long-term protection and lasting gloss.',
    price: 'QUOTE BASED',
    featured: false,
    features: [
      'Everything in Premium',
      'Paint preparation',
      'Ceramic coating application',
      'Wheel & glass protection',
      'Post-service care guidance',
    ],
  },
];

export const gallery = [
  { id: 1, category: 'Vehicles', image: photo('1787178605090-8532e8a6ba00', '/images/g1.svg', 'Matte black sports car on a polished concrete garage floor', 1400), span: 'md:col-span-2 md:row-span-2' },
  { id: 2, category: 'Finish details', image: photo('1708805282683-50a060eba80f', '/images/g2.svg', 'Gloved hand cleaning a car tire with a brush', 900), span: '' },
  { id: 3, category: 'Interior', image: photo('1625690180114-5530b1304127', '/images/g3.svg', 'Black Mercedes-Benz car interior', 900), span: '' },
  { id: 4, category: 'Polishing', image: photo('1780558852670-3f49298ecc1f', '/images/g4.svg', 'Polishing a blue car hood with an orbital buffer', 900), span: '' },
  { id: 5, category: 'Paint protection', image: photo('1632823469850-2f77dd9c7f93', '/images/g5.svg', 'Man waxing the hood of a car', 1400), span: 'md:col-span-2' },
  { id: 6, category: 'Vehicles', image: photo('1485291571150-772bcfc10da5', '/images/g6.svg', 'Black sedan', 900), span: '' },
];

/** Gallery disclaimer shown on the page. Update when real client photos replace the demo images. */
export const galleryNotice =
  'Demonstration images: free stock photography (Unsplash). They do not represent completed work by the business.';

/**
 * Testimonials: keep empty until you have REAL, verifiable reviews (with permission).
 * Shape: { quote, author, vehicle? }
 */
export const testimonials: { quote: string; author: string; vehicle?: string }[] = [];

export const trustIndicators = [
  { icon: 'sparkles', label: 'Meticulous finishing' },
  { icon: 'shield', label: 'Paint protection' },
  { icon: 'gem', label: 'Premium products' },
] as const;

export const vehicleServiceOptions = [
  'Interior Detailing',
  'Exterior Detailing',
  'Ceramic Coating',
  'Essential Detail',
  'Premium Detail',
  'Ultimate Protection',
  'Not sure yet',
];

/** Legal data. [PLACEHOLDER] values must be filled and the texts reviewed by a lawyer. */
export const legal = {
  companyName: '[Legal business name — to be provided]',
  address: '[Registered address — to be provided]',
  privacyEmail: 'privacy@example.com',
  jurisdiction: '[State / governing law — to be provided]',
  policyVersion: '2026-12-18',
  lastUpdated: 'December 18, 2026',
  /** Update to match the vendors you REALLY use (Privacy + Cookie policies read from this). */
  vendors: {
    formProvider: '[Form provider, e.g. Formspree — to be confirmed]',
    hosting: 'Vercel',
    analytics: '[Analytics provider — only if enabled, e.g. Google Analytics 4]',
    marketing: '[Advertising pixel — only if enabled, e.g. Meta Pixel]',
  },
};
