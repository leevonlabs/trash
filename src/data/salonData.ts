export type ServiceCategory =
  | 'Cutting & Styling'
  | 'Dimensional Color'
  | 'Scalp & Rituals';

export interface SalonService {
  id: string;
  index: string;
  category: ServiceCategory;
  name: string;
  durationMinutes: number;
  price: number;
  description: string;
}

export interface Stylist {
  id: string;
  name: string;
  role: string;
  specialty: string;
  experienceYears: number;
  bio: string;
  image: string;
  imageAlt: string;
  availabilityNote: string;
}

export interface ClientOutcome {
  id: string;
  clientName: string;
  clientRole: string;
  serviceTag: string;
  outcome: string;
}

export interface SalonHour {
  day: string;
  hours: string;
  isClosed?: boolean;
}

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_salon_interior_1797498104275.jpg',
  alt: 'Maison Verve daylight salon interior with travertine styling stations, arched brass mirrors, and oak cabinetry',
};

export const LOOKBOOK_IMAGES = {
  dimensionalColor: {
    src: '/src/assets/images/lookbook_dimensional_hair_1797498104706.jpg',
    alt: 'Glossy natural brunette hair with honey-chestnut dimensional hand-painted highlights in soft daylight',
    caption: 'Hand-Painted Honey Chestnut',
    detail: 'Ammonia-free gloss & ribbon balayage · 150 min',
  },
  botanicalRitual: {
    src: '/src/assets/images/ritual_botanical_scalp_1797498106354.jpg',
    alt: 'Botanical hair oil apothecary bottles, ceramic mixing bowl, and boar-bristle brush on a travertine counter',
    caption: 'Botanical Scalp Apothecary',
    detail: 'Cold-pressed rosemary, camellia & clay detox · 60 min',
  },
};

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const STUDIO_FACTS = [
  {
    value: '18 Years',
    label: 'Combined Studio Craft',
  },
  {
    value: '45–180 min',
    label: 'Unhurried Private Sessions',
  },
  {
    value: '100% Ammonia-Free',
    label: 'Botanical Gloss & Pigments',
  },
  {
    value: 'Tue–Sun',
    label: '9:00 AM – 8:00 PM',
  },
];

export const SALON_SERVICES: SalonService[] = [
  {
    id: 'svc-tailored-cut',
    index: '01',
    category: 'Cutting & Styling',
    name: 'Signature Architectural Cut & Finish',
    durationMinutes: 60,
    price: 1800,
    description:
      'Wet-and-dry precision shaping mapped to bone structure and natural growth patterns, finished with a botanical blowout.',
  },
  {
    id: 'svc-curly-sculpt',
    index: '02',
    category: 'Cutting & Styling',
    name: 'Dry Texture & Curl Sculpting',
    durationMinutes: 75,
    price: 2200,
    description:
      'Curl-by-curl dry sculpting designed for wavy, curly, and coily textures to maximize natural movement and longevity.',
  },
  {
    id: 'svc-editorial-blowout',
    index: '03',
    category: 'Cutting & Styling',
    name: 'Silk Press or Editorial Blowout',
    durationMinutes: 45,
    price: 1200,
    description:
      'Cleansing steam wash, heat-shield botanical mist, and round-brush styling for lasting body and mirror shine.',
  },
  {
    id: 'svc-balayage',
    index: '04',
    category: 'Dimensional Color',
    name: 'Bespoke Ribbon Balayage',
    durationMinutes: 165,
    price: 8500,
    description:
      'Hand-painted dimensional ribbons placed for seamless grow-out, paired with bond-building treatment and tonal gloss.',
  },
  {
    id: 'svc-botanical-gloss',
    index: '05',
    category: 'Dimensional Color',
    name: 'Ammonia-Free Botanical Gloss & Tone',
    durationMinutes: 60,
    price: 3200,
    description:
      'Plant-derived demi-permanent pigment glaze that neutralizes brassiness, seals the cuticle, and restores luminous depth.',
  },
  {
    id: 'svc-single-process',
    index: '06',
    category: 'Dimensional Color',
    name: 'Root-to-Tip Single Process Color',
    durationMinutes: 105,
    price: 4500,
    description:
      'Full-coverage organic pigment formulation tailored for rich natural brunettes, warm coppers, or dimensional coverage.',
  },
  {
    id: 'svc-scalp-headspa',
    index: '07',
    category: 'Scalp & Rituals',
    name: 'Japanese Micro-Mist Scalp Ritual',
    durationMinutes: 60,
    price: 3800,
    description:
      'Microscopic scalp analysis, mineral clay exfoliation, warm rosemary oil infusion, and acupressure massage under micro-mist steam.',
  },
  {
    id: 'svc-keratin-bond',
    index: '08',
    category: 'Scalp & Rituals',
    name: 'Camellia Lipid & Bond Restoration',
    durationMinutes: 45,
    price: 2400,
    description:
      'Intensive amino-acid and cold-pressed camellia treatment formulated for color-treated or heat-stressed hair fibers.',
  },
];

export const STYLISTS: Stylist[] = [
  {
    id: 'stylist-elena',
    name: 'Elena Vance',
    role: 'Creative Director',
    specialty: 'Architectural Bob & Precision Dry Cutting',
    experienceYears: 14,
    bio: 'Trained in Paris and Mumbai, Elena shapes effortless silhouettes that hold their line for months between visits.',
    image: '/src/assets/images/stylist_elena_portrait_1797498103931.jpg',
    imageAlt: 'Portrait of Creative Director Elena Vance in charcoal linen blazer at Maison Verve',
    availabilityNote: 'Tue – Sat',
  },
  {
    id: 'stylist-marcus',
    name: 'Marcus Cole',
    role: 'Master Stylist',
    specialty: 'Tailored Menswear & Textured Layers',
    experienceYears: 11,
    bio: 'Known for razor-and-scissor texture work, Marcus crafts adaptable cuts that move naturally with minimal daily product.',
    image: '/src/assets/images/stylist_marcus_portrait_1797498103917.jpg',
    imageAlt: 'Portrait of Master Stylist Marcus Cole holding shears inside the travertine salon',
    availabilityNote: 'Wed – Sun',
  },
  {
    id: 'stylist-sora',
    name: 'Sora Takahashi',
    role: 'Lead Botanical Colorist',
    specialty: 'Dimensional Balayage & Scalp Therapy',
    experienceYears: 10,
    bio: 'Specializing in low-toxicity pigments and Japanese scalp care, Sora pairs nuanced sunlight color with long-term hair health.',
    image: '/src/assets/images/stylist_sora_portrait_1797498105038.jpg',
    imageAlt: 'Portrait of Lead Colorist Sora Takahashi hand-painting color in an oatmeal linen apron',
    availabilityNote: 'Tue – Sat',
  },
];

export const CLIENT_OUTCOMES: ClientOutcome[] = [
  {
    id: 'out-1',
    clientName: 'Claire Bennett',
    clientRole: 'Architectural Art Director, Suryaraopeta',
    serviceTag: 'Ribbon Balayage · Sora Takahashi',
    outcome:
      'Transitioned from harsh bi-monthly bleach to ammonia-free ribbon balayage; color stayed seamless for 16 weeks with zero breakage.',
  },
  {
    id: 'out-2',
    clientName: 'David Morales',
    clientRole: 'Industrial Designer, Jagannaickpur',
    serviceTag: 'Architectural Cut & Scalp Ritual · Marcus Cole',
    outcome:
      'Replaced rushed 20-minute trims with a tailored scissor cut and micro-mist scalp detox, eliminating seasonal dryness in two visits.',
  },
  {
    id: 'out-3',
    clientName: 'Priya Nair',
    clientRole: 'Editorial Book Publisher, Vidyut Nagar',
    serviceTag: 'Dry Curl Sculpting · Elena Vance',
    outcome:
      'Reshaped heavy, triangle-prone curls dry by curl cluster; daily styling time dropped from 40 minutes to 12 minutes.',
  },
];

export const SALON_HOURS: SalonHour[] = [
  { day: 'Tuesday – Friday', hours: '9:00 AM – 8:00 PM' },
  { day: 'Saturday', hours: '9:00 AM – 7:00 PM' },
  { day: 'Sunday', hours: '10:00 AM – 6:00 PM' },
  { day: 'Monday', hours: 'Closed for Studio Education', isClosed: true },
];

export const TIME_SLOTS = [
  '9:30 AM',
  '11:00 AM',
  '12:30 PM',
  '2:00 PM',
  '3:30 PM',
  '5:00 PM',
  '6:15 PM',
];
