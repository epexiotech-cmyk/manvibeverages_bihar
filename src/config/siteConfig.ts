export interface PackSizeItem {
  id: string;
  size: string;
  tag: string;
  useCase: string;
  isFlagship?: boolean;
  highlight?: boolean;
}

export interface ProductItem {
  id: string;
  name: string;
  size: string;
  tagline: string;
  description: string;
  image: string;
  badge?: string;
  highlights: string[];
  available: boolean;
}

export interface PurificationStage {
  step: number;
  title: string;
  description: string;
  highlight?: boolean;
}

export interface TrustPillar {
  id: string;
  title: string;
  description: string;
}

export interface InquiryOption {
  id: string;
  label: string;
  segment: string;
  defaultMessage: string;
}

const FULL_ADDRESS =
  'Plot No. 1635, Village Balthar (Sikta), West Champaran, Bettiah, Bihar - 845307, India';

export const siteConfig = {
  companyName: 'Manvi Beverages',
  brandName: 'Aquaessence',
  brandTitle: 'Aquaessence',
  tagline: 'The Essence of Purity',
  established: 'January 2027',
  regionalBadge: 'Champaran का अपना Brand',
  categoryLabel: 'Premium Packaged Drinking Water',
  domain: 'https://manvibeverages.in',

  /**
   * COMPLIANCE: Paste your official 14-digit FSSAI License Number below once issued.
   * Leave as "" (empty string) to keep the FSSAI badge hidden in the UI.
   */
  fssaiNumber: '',

  contact: {
    phoneDisplay: '+91 7033703890',
    phoneHref: 'tel:+917033703890',
    whatsappNumber: '917033703890',
    email: 'manvi.aquaessence@gmail.com',
    emailHref: 'mailto:manvi.aquaessence@gmail.com',
    youtubeUrl: 'https://www.youtube.com/@dhananjaypatel7443',
    address: FULL_ADDRESS,
    // Swap with exact Google Maps pin URL when available
    googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(FULL_ADDRESS)}`,
  },

  assets: {
    logos: {
      drop: '/assets/logo/drop-logo.png',
      full: '/assets/logo/full-logo.png',
      name: '/assets/logo/manvi-beverages-name.png',
      aquaessenceProduct: '/assets/logo/aquaessence-product-logo.png',
    },
    images: {
      bottle1L: '/assets/bottle-1l.jpeg',
      boyHoldingBottle: '/assets/boy-holding-bottle.jpeg',
      aquaessenceLogo: '/assets/aquaessence-logo.jpeg',
      posterHero: '/assets/poster-hero.jpeg',
    },
  },

  about: {
    heading: 'Welcome to Aquaessence',
    paragraphs: [
      'Aquaessence is a packaged drinking water brand from Manvi Beverages, established in January 2027 with a vision to deliver quality drinking water with a commitment to purity and customer trust.',
      'Inspired by the importance of water in everyday life, our brand stands for freshness, quality and responsible manufacturing.',
      'Proudly associated with West Champaran, Bihar - 845307, Curving purity across- Retailers, Aquaessence aims to bring a premium drinking water experience to households, businesses, hotels, restaurants and events.',
    ],
    vision: {
      title: 'Our Vision',
      text: 'To become a recognised and trusted packaged drinking water brand, bringing quality, freshness and confidence to consumers across Bihar and beyond.',
    },
    mission: {
      title: 'Our Mission',
      text: 'To deliver packaged drinking water through responsible manufacturing, quality-focused processes and customer-oriented service.',
    },
  },

  purification: {
    heading: 'Purification & Manufacturing Process',
    lead: 'Purity is our commitment. Quality is our responsibility.',
    closingNote:
      'Our goal is to maintain consistent quality throughout the manufacturing process and meet applicable packaged drinking water standards.',
    stages: [
      {
        step: 1,
        title: 'Multi-stage filtration.',
        description: 'Thorough multi-media filtration to remove suspended particles and impurities.',
      },
      {
        step: 2,
        title: 'Reverse Osmosis (RO) treatment.',
        description: 'Precision RO membrane purification for balanced, crisp drinking water.',
      },
      {
        step: 3,
        title: 'UV treatment.',
        description: 'Ultraviolet disinfection for reliable microbiological safety.',
      },
      {
        step: 4,
        title: 'OZONIZED (Ozone Disinfection).',
        description:
          'Advanced ozonation for lasting freshness, crisp taste, and superior microbiological protection.',
        highlight: true,
      },
      {
        step: 5,
        title: 'Hygienic bottling and packaging.',
        description: 'Controlled, clean bottling with tamper-evident sealing.',
      },
      {
        step: 6,
        title: 'Quality monitoring and process control.',
        description: 'Continuous checks at every stage to ensure consistent purity.',
      },
    ] satisfies PurificationStage[],
  },

  whyChooseUs: {
    heading: 'Why Choose Aquaessence?',
    items: [
      {
        id: 'quality-focused',
        title: 'Quality Focused',
        description: 'Commitment to consistent product quality.',
      },
      {
        id: 'premium-experience',
        title: 'Premium Experience',
        description: 'Elegant packaging and brand presentation.',
      },
      {
        id: 'hygienic-manufacturing',
        title: 'Hygienic Manufacturing',
        description: 'Focus on cleanliness and controlled production.',
      },
      {
        id: 'customer-trust',
        title: 'Customer Trust',
        description: 'Building long-term relationships with customers.',
      },
      {
        id: 'local-pride',
        title: 'Local Pride',
        description: 'A brand proudly associated with Champaran.',
      },
    ] satisfies TrustPillar[],
  },

  products: [
    {
      id: 'aquaessence-1l',
      name: 'Aquaessence 1 Litre',
      size: '1000 ml (1L)',
      tagline: 'The Essence of Purity',
      description:
        'Our flagship 1L packaged drinking water bottle designed for households, businesses, hotels, restaurants, and events.',
      image: '/assets/bottle-1l.jpeg',
      badge: 'Flagship Pack',
      highlights: [
        'RO Purified',
        'UV Treated',
        'OZONIZED',
        'Multi-Stage Filtration',
        'Tamper-Evident Royal Blue Cap',
        'Hygienically Bottled in West Champaran',
      ],
      available: true,
    },
  ] satisfies ProductItem[],

  packSizes: [
    {
      id: '250ml',
      size: '250 ml',
      tag: 'Event & Travel Pack',
      useCase: 'Events, Weddings, Meetings & Travel',
      highlight: true,
    },
    {
      id: '500ml',
      size: '500 ml',
      tag: 'On-the-Go Pack',
      useCase: 'Retail, Restaurants, Hotels & On-the-Go',
      highlight: true,
    },
    {
      id: '1l',
      size: '1 L',
      tag: 'Flagship',
      useCase: 'Households, Offices & Daily Hydration',
      isFlagship: true,
    },
  ] satisfies PackSizeItem[],

  upcomingPacksNote:
    'Available in 250 ml, 500 ml, and 1 L bottles — contact us for custom bulk & dealership requirements.',

  targetSegments: ['Retailers', 'Households', 'Businesses', 'Hotels', 'Restaurants', 'Events'],

  inquiryOptions: [
    {
      id: 'dealership',
      label: 'Dealership / Distributorship',
      segment: 'Businesses',
      defaultMessage:
        'Hello Manvi Beverages, I am interested in Aquaessence dealership / distributorship opportunities (250 ml, 500 ml & 1 L) in my area.',
    },
    {
      id: 'hotels-restaurants',
      label: 'Hotel / Restaurant Supply',
      segment: 'Hotels & Restaurants',
      defaultMessage:
        'Hello Manvi Beverages, we would like to enquire about regular Aquaessence (250 ml / 500 ml / 1 L) bottle supply for our hotel / restaurant.',
    },
    {
      id: 'events',
      label: 'Wedding & Event Bulk Order',
      segment: 'Events',
      defaultMessage:
        'Hello Manvi Beverages, I need bulk Aquaessence packaged drinking water (250 ml / 500 ml / 1 L) for an upcoming wedding / event.',
    },
    {
      id: 'business-office',
      label: 'Business / Office Supply',
      segment: 'Businesses',
      defaultMessage:
        'Hello Manvi Beverages, we would like to enquire about regular Aquaessence drinking water supply (250 ml / 500 ml / 1 L) for our business / office.',
    },
    {
      id: 'retail-household',
      label: 'Retail Inquiry',
      segment: 'Households',
      defaultMessage:
        'Hello Manvi Beverages, I would like to enquire about retail / household supply of Aquaessence (250 ml / 500 ml / 1 L) packaged drinking water.',
    },
  ] satisfies InquiryOption[],
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const message =
    customMessage?.trim() ||
    'Hello Manvi Beverages, I would like to enquire about Aquaessence packaged drinking water.';
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
