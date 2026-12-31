import { JOURNAL_STORIES, JournalStory } from './journalData';
import {
  PRODUCTS,
  ProductItem,
  RITUALS,
  RitualItem,
  SANCTUARY_SPACES,
  SanctuarySpace,
} from './maisonData';

export type EscapeMoodId = 'serenity' | 'romance' | 'wellness' | 'discovery';

export interface EscapeMood {
  id: EscapeMoodId;
  label: string;
  tagline: string;
  reflection: string;
  image: string;
  imageAlt: string;
  ritualIds: string[];
  spaceIds: string[];
  productIds: string[];
  storyIds: string[];
}

export interface EscapeItemRef {
  key: string;
  type: 'Treatment' | 'The Riad' | 'Product' | 'Journal';
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  priceMad?: number;
  ritualId?: string;
  storyId?: string;
}

export const ESCAPE_MOODS: EscapeMood[] = [
  {
    id: 'serenity',
    label: 'Serenity',
    tagline: 'Still water, soft sunlight, and unhurried quiet.',
    reflection:
      'A gentle itinerary centered on breathing space, luminous limestone courtyards, and slow moments away from the pace of the day.',
    image: '/src/assets/images/hero_soft_moroccan_sanctuary_1798637962661.jpg',
    imageAlt:
      'Sunlit serene Moroccan courtyard with warm ivory arches and calm pale sage reflecting pool',
    ritualIds: ['atlas-cedar-argan-ritual', 'rosewater-cellular-calm'],
    spaceIds: ['courtyard', 'tea-salon'],
    productIds: ['orange-blossom-hydrosol'],
    storyIds: ['art-of-slow-mornings'],
  },
  {
    id: 'romance',
    label: 'Romance',
    tagline: 'Candlelit steam, damask rose, and shared stillness.',
    reflection:
      'Intimate rituals inspired by warm candlelight, soft blush rose petals, and unhurried tea beneath shaded garden arches.',
    image: '/src/assets/images/riad_candlelit_hammam_1798562933839.jpg',
    imageAlt:
      'Candlelit Moroccan hammam interior with glowing beeswax candles, marble basin, and soft steam',
    ritualIds: ['rose-tea-sanctuary-journey', 'saffron-silk-wrap'],
    spaceIds: ['hammam', 'tea-salon'],
    productIds: ['dades-rose-elixir'],
    storyIds: ['a-taste-of-sakina'],
  },
  {
    id: 'wellness',
    label: 'Wellness',
    tagline: 'Eucalyptus steam, mineral clay, and botanical care.',
    reflection:
      'A restorative sequence drawing on traditional Moroccan bathing craft, pure Atlas clays, and first-press argan nourishment.',
    image: '/src/assets/images/ritual_tadelakt_hammam_1798561189213.jpg',
    imageAlt:
      'Minimalist tadelakt hammam suite with warm sunlight shaft, antique brass bowl, and cream linen towels',
    ritualIds: ['royal-beldi-hammam', 'neroli-radiance-facial'],
    spaceIds: ['hammam'],
    productIds: ['argan-elixir', 'beldi-rhassoul-set'],
    storyIds: ['rituals-of-serenity'],
  },
  {
    id: 'discovery',
    label: 'Discovery',
    tagline: 'Quiet archways, cultural craft, and Moroccan heritage.',
    reflection:
      'An evocative path through handcrafted zellige geometry, traditional tea hospitality, and stories of hidden places across Morocco.',
    image: '/src/assets/images/journal_hidden_corners_1798641451769.jpg',
    imageAlt:
      'Quiet Moroccan plaster archway opening onto worn stone steps, olive trees, and pale bougainvillea',
    ritualIds: ['saffron-silk-wrap', 'rose-tea-sanctuary-journey'],
    spaceIds: ['courtyard', 'tea-salon'],
    productIds: ['beldi-rhassoul-set', 'orange-blossom-hydrosol'],
    storyIds: ['hidden-corners-of-morocco', 'a-taste-of-sakina'],
  },
];

export function getCuratedItemsForMood(mood: EscapeMood): EscapeItemRef[] {
  const rituals = mood.ritualIds
    .map((id) => RITUALS.find((item) => item.id === id))
    .filter((item): item is RitualItem => Boolean(item))
    .map<EscapeItemRef>((r) => ({
      key: `ritual:${r.id}`,
      type: 'Treatment',
      title: r.title,
      subtitle: `${r.category} · ${r.durationMinutes} min`,
      image: r.image,
      imageAlt: r.imageAlt,
      priceMad: r.priceMad,
      ritualId: r.id,
    }));

  const spaces = mood.spaceIds
    .map((id) => SANCTUARY_SPACES.find((item) => item.id === id))
    .filter((item): item is SanctuarySpace => Boolean(item))
    .map<EscapeItemRef>((s) => ({
      key: `space:${s.id}`,
      type: 'The Riad',
      title: s.label,
      subtitle: s.subtitle,
      image: s.image,
      imageAlt: s.imageAlt,
    }));

  const products = mood.productIds
    .map((id) => PRODUCTS.find((item) => item.id === id))
    .filter((item): item is ProductItem => Boolean(item))
    .map<EscapeItemRef>((p) => ({
      key: `product:${p.id}`,
      type: 'Product',
      title: p.name,
      subtitle: `${p.category} · ${p.volume}`,
      image: p.image,
      imageAlt: p.imageAlt,
      priceMad: p.priceMad,
    }));

  const stories = mood.storyIds
    .map((id) => JOURNAL_STORIES.find((item) => item.id === id))
    .filter((item): item is JournalStory => Boolean(item))
    .map<EscapeItemRef>((j) => ({
      key: `story:${j.id}`,
      type: 'Journal',
      title: j.title,
      subtitle: `${j.category} · ${j.readTime}`,
      image: j.image,
      imageAlt: j.imageAlt,
      storyId: j.id,
    }));

  return [...rituals, ...spaces, ...products, ...stories];
}

export function buildAllEscapeItemsMap(): Record<string, EscapeItemRef> {
  const map: Record<string, EscapeItemRef> = {};
  for (const mood of ESCAPE_MOODS) {
    for (const item of getCuratedItemsForMood(mood)) {
      map[item.key] = item;
    }
  }
  return map;
}
