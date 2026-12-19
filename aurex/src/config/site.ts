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
export const images = {
  hero: { src: '/images/hero.svg', alt: 'Black sports car in a dark studio with golden rim lighting' },
  about: { src: '/images/about.svg', alt: 'Detailer polishing the paint of a vehicle' },
  interior: { src: '/images/interior.svg', alt: 'Detailed leather interior of a premium vehicle' },
  exterior: { src: '/images/exterior.svg', alt: 'Glossy exterior paint finish with reflections' },
  ceramic: { src: '/images/ceramic.svg', alt: 'Ceramic-coated paint with water beading' },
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
  { id: 1, category: 'Vehicles', image: { src: '/images/g1.svg', alt: 'Black coupe in dramatic low-key lighting' }, span: 'md:col-span-2 md:row-span-2' },
  { id: 2, category: 'Finish details', image: { src: '/images/g2.svg', alt: 'Close-up of a polished headlight and paint' }, span: '' },
  { id: 3, category: 'Interior', image: { src: '/images/g3.svg', alt: 'Stitched leather seat detail' }, span: '' },
  { id: 4, category: 'Polishing', image: { src: '/images/g4.svg', alt: 'Machine polisher on a glossy hood' }, span: '' },
  { id: 5, category: 'Paint protection', image: { src: '/images/g5.svg', alt: 'Water beading on protected paint' }, span: 'md:col-span-2' },
  { id: 6, category: 'Vehicles', image: { src: '/images/g6.svg', alt: 'Sports sedan reflecting studio lights' }, span: '' },
];

/** Gallery disclaimer is shown on the page: images are illustrative until replaced with real work. */
export const galleryNotice =
  'Gallery images are illustrative placeholders and do not represent completed work by the business.';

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
