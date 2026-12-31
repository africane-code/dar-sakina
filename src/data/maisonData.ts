export type TreatmentCategory = 'All' | 'Hammam' | 'Bodywork' | 'Facial Care';

export interface RitualItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<TreatmentCategory, 'All'>;
  durationMinutes: number;
  priceMad: number;
  summary: string;
  description: string;
  botanicals: string[];
  steps: string[];
  image: string;
  imageAlt: string;
}

export interface SanctuarySpace {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  description: string;
  materials: string[];
  lightNote: string;
  image: string;
  imageAlt: string;
}

export interface ProductItem {
  id: string;
  category: string;
  name: string;
  volume: string;
  priceMad: number;
  notes: string;
  origin: string;
  image: string;
  imageAlt: string;
}

export function formatMad(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} MAD`;
}

export const BRAND = {
  name: 'DAR SAKINA',
  descriptor: 'MAISON DE BIEN-ÊTRE',
  businessType: 'Luxury Moroccan Spa & Hammam',
  tagline: 'Where Moroccan Rituals Meet Pure Serenity.',
  location: 'Marrakech, Morocco',
  phone: '+212 500 000 000',
  whatsappLabel: 'WhatsApp (Demo)',
  email: 'hello@darsakina.example',
  hours: '09:00 – 21:00',
  heroImage: '/src/assets/images/hero_soft_moroccan_sanctuary_1798637962661.jpg',
};

export const SANCTUARY_FACTS = [
  { label: 'Hours (Demo)', value: 'Daily, 09:00 – 21:00' },
  { label: 'Category', value: 'Luxury Spa & Hammam' },
  { label: 'Location', value: 'Marrakech, Morocco' },
  { label: 'Sample Pricing', value: 'Displayed in MAD' },
];

export const RITUALS: RitualItem[] = [
  {
    id: 'royal-beldi-hammam',
    index: '01',
    title: 'Royal Beldi Hammam',
    category: 'Hammam',
    durationMinutes: 75,
    priceMad: 1500,
    summary: 'Eucalyptus steam, black olive soap purification, kessa exfoliation, and warm Atlas clay wrap.',
    description:
      'Performed inside a private vaulted tadelakt suite heated gently by morning sunlight and eucalyptus steam. Traditional black olive soap prepares the skin before a slow kessa exfoliation, followed by a warm Atlas clay mask infused with orange blossom hydrosol.',
    botanicals: ['Aged Beldi Olive Soap', 'Atlas Rhassoul Clay', 'Eucalyptus Globulus', 'Orange Blossom Water'],
    steps: [
      'Warm marble acclimation and herbal steam infusion',
      'Application of aged black olive soap infused with eucalyptus',
      'Full-body purification with hand-woven kessa glove',
      'Restorative rhassoul clay wrap and rosewater rinse',
      'Post-ritual mint and neroli infusion in the courtyard salon',
    ],
    image: '/src/assets/images/ritual_tadelakt_hammam_1798561189213.jpg',
    imageAlt: 'Sunlit pale tadelakt hammam suite with antique brass vessel and folded ivory linen towels',
  },
  {
    id: 'atlas-cedar-argan-ritual',
    index: '02',
    title: 'Atlas Cedar & Argan Ritual',
    category: 'Bodywork',
    durationMinutes: 90,
    priceMad: 1750,
    summary: 'Slow, rhythmic full-body bodywork using warmed first-press argan oil and High Atlas cedarwood.',
    description:
      'An enveloping full-body massage designed to quiet the nervous system and restore deep stillness. Unrefined argan oil sourced from women-led cooperatives in Essaouira is warmed with subtle notes of cedarwood, sweet almond, and wild geranium.',
    botanicals: ['Cold-Pressed Argan Oil', 'High Atlas Cedarwood', 'Sweet Almond Oil', 'Wild Rose Geranium'],
    steps: [
      'Breath grounding with warm cedar and bergamot compress',
      'Slow rhythmic palmar strokes along back and shoulders',
      'Focused release across neck, temples, and calves',
      'Quiet resting moment beneath draped unbleached linen',
    ],
    image: '/src/assets/images/ritual_massage_suite_1798561189164.jpg',
    imageAlt: 'Serene Moroccan treatment suite with ivory linen massage table, argan oil bottle, and carved cedarwood panel',
  },
  {
    id: 'rose-tea-sanctuary-journey',
    index: '03',
    title: 'The Sakina Sanctuary Journey',
    category: 'Hammam',
    durationMinutes: 150,
    priceMad: 2800,
    summary: 'Our signature half-day immersion pairing private hammam, argan massage, and courtyard tea service.',
    description:
      'Reserved for guests wishing to unhurry the entire afternoon. Begin with our traditional tadelakt hammam purification, transition to a 60-minute bespoke botanical massage, and conclude by the reflecting pool with orange blossom tea, fresh figs, and rose petal pastries.',
    botanicals: ['Damask Rose Petals', 'First-Press Argan', 'Wild Thyme & Mint', 'Orange Blossom Hydrosol'],
    steps: [
      'Welcome courtyard foot soak with warm rose petals',
      '60-minute private tadelakt hammam ceremony',
      '60-minute tailored botanical body massage',
      '30-minute unhurried tea ceremony in the garden salon',
    ],
    image: '/src/assets/images/sanctuary_tea_salon_1798561190142.jpg',
    imageAlt: 'Peaceful riad tea salon with brushed brass tray, amber tea glasses, and dried damask rose petals',
  },
  {
    id: 'neroli-radiance-facial',
    index: '04',
    title: 'Neroli Radiance Facial',
    category: 'Facial Care',
    durationMinutes: 60,
    priceMad: 1350,
    summary: 'Sculpting lymphatic facial with distilled bitter orange blossom, white kaolin clay, and prickly pear oil.',
    description:
      'A luminous, restorative facial rooted in Moroccan botanical skincare. Gentle steam softens the complexion before a mineral honey-clay polish, prolonged sculptural facial massage with rare prickly pear seed elixir, and cooling rosewater compresses.',
    botanicals: ['Prickly Pear Seed Oil', 'Bitter Orange Neroli', 'White Kaolin Clay', 'Raw Mountain Honey'],
    steps: [
      'Double aromatic cleanse with warm neroli hydrosol',
      'Fine kaolin and raw honey illuminating polish',
      'Sculpting lymphatic drainage massage',
      'Cooling rest and botanical elixir seal',
    ],
    image: '/src/assets/images/treatment_neroli_facial_1798561841414.jpg',
    imageAlt: 'Travertine spa tray with amber glass prickly pear oil, white kaolin clay bowl, neroli blossoms, and rolled linen towels',
  },
  {
    id: 'saffron-silk-wrap',
    index: '05',
    title: 'Taliouine Saffron & Silk Wrap',
    category: 'Bodywork',
    durationMinutes: 75,
    priceMad: 1600,
    summary: 'Warm cocoon of golden Taliouine saffron, whipped shea balm, and sesame oil to illuminate dry skin.',
    description:
      'Inspired by ancient bridal beauty rituals from southern Morocco, this comforting body treatment drenches tired skin in antioxidants and delicate floral warmth. While wrapped in linen, enjoy a slow scalp and temple pressure massage.',
    botanicals: ['Taliouine Saffron Threads', 'Unrefined Shea Butter', 'Golden Sesame Oil', 'Jasmine Blossom'],
    steps: [
      'Gentle dry brushing to awaken circulation',
      'Application of warm saffron and shea balm',
      'Warm linen cocoon with soothing scalp massage',
      'Light misting of organic jasmine water',
    ],
    image: '/src/assets/images/treatment_saffron_wrap_1798561841568.jpg',
    imageAlt: 'Brass dish with Taliouine saffron threads beside ceramic bowl of whipped shea balm and warm linen cloth',
  },
  {
    id: 'rosewater-cellular-calm',
    index: '06',
    title: 'Dadès Rose Soothing Facial',
    category: 'Facial Care',
    durationMinutes: 75,
    priceMad: 1500,
    summary: 'Deeply calming botanical care using Valley of Roses distillate, damask petals, and wild chamomile.',
    description:
      'Crafted specifically for skin seeking quiet restoration after travel or desert sun. Pure Dadès Valley rose hydrosol cools and rebalances while gentle cold-pressed jojoba and chamomile calm visible redness.',
    botanicals: ['Dadès Damask Rose', 'Wild Chamomile', 'Golden Jojoba', 'Aloe Vera Essence'],
    steps: [
      'Cool compress infusion with pure rose distillate',
      'Delicate botanical cream cleanse',
      'Soothing chamomile and aloe facial veil',
      'Gentle neck and shoulder release',
    ],
    image: '/src/assets/images/treatment_rose_calm_1798561841323.jpg',
    imageAlt: 'Carved pale marble basin with floating blush damask rose petals, glass rosewater bottle, and folded compresses',
  },
];

export const SANCTUARY_SPACES: SanctuarySpace[] = [
  {
    id: 'courtyard',
    label: 'The Courtyard',
    title: 'Still Water & Filtered Sunlight',
    subtitle: 'Heart of the Riad',
    description:
      'Step beyond the cedarwood street door into a sheltered garden where time softens. Honed limestone pavers frame a handcrafted olive-and-cream zellige fountain, shaded by mature olive trees while sheer ivory linens breathe in the breeze.',
    materials: ['Honed Limestone', 'Hand-Cut Zellige Mosaic', 'Carved Plaster Archways', 'Hand-Woven Linen'],
    lightNote: 'Best experienced between 09:30 and 12:00 as golden morning light crosses the zellige basin.',
    image: '/src/assets/images/riad_zellige_courtyard_1798562933243.jpg',
    imageAlt: 'Sunlit Marrakech riad courtyard corner with pale olive zellige wall fountain, carved arch, and potted olive tree',
  },
  {
    id: 'hammam',
    label: 'Tadelakt Hammam',
    title: 'Sculpted Lime & Candlelit Steam',
    subtitle: 'Six Private Vaulted Suites',
    description:
      'Hand-troweled by master maalems using lime mortar polished with river stones and olive oil soap, our softly curved tadelakt walls hold gentle radiant heat illuminated by beeswax candles and warm brass lanterns.',
    materials: ['River-Polished Tadelakt', 'Carved Marble Basins', 'Brushed Antique Brass', 'Organic Waffle Towels'],
    lightNote: 'Warm candlelight flickers gently across carved alcoves and soft eucalyptus steam.',
    image: '/src/assets/images/riad_candlelit_hammam_1798562933839.jpg',
    imageAlt: 'Candlelit luxury Moroccan hammam interior with curved tadelakt alcove, marble basin, folded waffle towels, and gentle steam',
  },
  {
    id: 'tea-salon',
    label: 'Tea Salon',
    title: 'A Quiet Post-Ritual Pause',
    subtitle: 'Garden Loggia',
    description:
      'Every treatment concludes without haste inside the shaded garden salon. Guests linger on linen banquettes with warm infusions of fresh nana mint, orange blossom water, dried Dadès rosebuds, and dates served on hammered antique brass.',
    materials: ['Unbleached Belgian Linen', 'Hammered Brass Trays', 'Hand-Cut Zellige Floor', 'Carved Cedar'],
    lightNote: 'Open lime-plaster arches frame sunlit olive branches and fragrant courtyard greenery.',
    image: '/src/assets/images/riad_luxury_lounge_1798562934137.jpg',
    imageAlt: 'Sunlit Moroccan riad spa relaxation salon opening onto garden with olive cushions, brass tea tray, and zellige tile floor',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'argan-elixir',
    category: 'Facial & Body Oil',
    name: 'First-Press Argan Elixir',
    volume: '50 ml · Amber Glass',
    priceMad: 720,
    notes: 'Cold-pressed from unroasted kernels for delicate nighttime nourishment of face, hair, and cuticles.',
    origin: 'Essaouira Cooperative',
    image: '/src/assets/images/apothecary_argan_elixir_1798561191613.jpg',
    imageAlt: 'Amber glass dropper bottle of golden Moroccan argan oil on pale travertine stone',
  },
  {
    id: 'beldi-rhassoul-set',
    category: 'Hammam Ritual Duo',
    name: 'Rhassoul Clay & Stoneware Jar',
    volume: '250 g · Ceramic Vessel',
    priceMad: 580,
    notes: 'Mineral-rich Atlas volcanic clay paired with a reusable hand-thrown ivory stoneware vessel and olive spoon.',
    origin: 'High Atlas Mountains',
    image: '/src/assets/images/apothecary_beldi_ritual_1798561190693.jpg',
    imageAlt: 'Matte ivory stoneware jar beside ceramic bowl of rhassoul clay and linen cloth',
  },
  {
    id: 'orange-blossom-hydrosol',
    category: 'Botanical Mist',
    name: 'Bitter Orange Blossom Hydrosol',
    volume: '100 ml · Misting Bottle',
    priceMad: 450,
    notes: 'Steam-distilled in copper alembics during the April harvest to calm skin, soften linens, and quiet evening routines.',
    origin: 'Ourika Valley',
    image: '/src/assets/images/product_neroli_hydrosol_1798562931972.jpg',
    imageAlt: 'Clear glass misting bottle with brass atomizer beside fresh white neroli orange blossoms on pale travertine',
  },
  {
    id: 'dades-rose-elixir',
    category: 'Botanical Infusion',
    name: 'Damask Rose Petal Water',
    volume: '100 ml · Misting Bottle',
    priceMad: 490,
    notes: 'First distillation of hand-picked Rosa damascena gathered before dawn along the valley slopes.',
    origin: 'Kelaat M’Gouna',
    image: '/src/assets/images/product_damask_rosewater_1798562932865.jpg',
    imageAlt: 'Amber glass rosewater spray bottle with antique brass cap beside blush damask rose petals on warm limestone',
  },
];
