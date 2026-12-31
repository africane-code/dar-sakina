export interface RoomHotspot {
  id: string;
  x: number; // percentage 0-100 across the scene image
  y: number; // percentage 0-100 down the scene image
  label: string;
  targetViewpointId: string;
}

export interface RoomInfoPin {
  id: string;
  x: number;
  y: number;
  title: string;
  material: string;
  detail: string;
}

export interface RoomViewpoint {
  id: string;
  areaLabel: string;
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  initialPanX?: number; // -1 to 1 offset
  hotspots: RoomHotspot[];
  infoPins: RoomInfoPin[];
}

export interface RoomSuite {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  viewpoints: RoomViewpoint[];
}

export const ROOM_SUITES: RoomSuite[] = [
  {
    id: 'suite-yasmin',
    index: '01',
    name: 'Suite Yasmin',
    subtitle: 'Courtyard Concept · Demo Suite',
    summary:
      'An airy suite concept pairing lime-plaster arches, a sunlit stone bath alcove, and direct opening toward a quiet garden terrace.',
    highlights: ['Curved Tadelakt Arch', 'Stone Soaking Alcove', 'Shaded Linen Terrace', 'Garden Tea Loggia'],
    viewpoints: [
      {
        id: 'yasmin-bedroom',
        areaLabel: 'Bedroom',
        title: 'Morning Light in the Sleeping Alcove',
        caption:
          'Softly troweled ivory plaster catches early desert daylight while sheer curtains open toward the sheltered garden courtyard.',
        image: '/src/assets/images/room_suite_bedroom_1798643099740.jpg',
        imageAlt:
          'Sunlit contemporary Moroccan suite bedroom with curved ivory tadelakt headboard arch, cream linen bed, travertine side tables, and arched courtyard doorway',
        initialPanX: 0,
        hotspots: [
          {
            id: 'h-yb-terrace',
            x: 23,
            y: 49,
            label: 'Step to Terrace',
            targetViewpointId: 'yasmin-terrace',
          },
          {
            id: 'h-yb-bath',
            x: 49,
            y: 56,
            label: 'View Bath Alcove',
            targetViewpointId: 'yasmin-bath',
          },
        ],
        infoPins: [
          {
            id: 'i-yb-arch',
            x: 73,
            y: 34,
            title: 'Sculpted Tadelakt Arch',
            material: 'Hand-Polished Lime Plaster',
            detail:
              'Traditional lime mortar smoothed in soft sweeping curves to reflect warm morning light without glare or heavy ornament.',
          },
          {
            id: 'i-yb-table',
            x: 88,
            y: 73,
            title: 'Carved Travertine Table',
            material: 'Honed Natural Stone',
            detail:
              'Raw travertine blocks anchor the bedside beside unbleached linen drapery and quiet brushed brass sconces.',
          },
        ],
      },
      {
        id: 'yasmin-bath',
        areaLabel: 'Bath Alcove',
        title: 'Sage Zellige & Carved Stone Bath',
        caption:
          'Daylight pours from an overhead skylight across hand-cut sage tiles and a monolithic soaking tub.',
        image: '/src/assets/images/room_suite_bathroom_1798643099479.jpg',
        imageAlt:
          'Serene luxury Moroccan suite bathroom with pale sage zellige wall beneath a skylight, freestanding carved stone tub, and folded ivory towels',
        initialPanX: 0,
        hotspots: [
          {
            id: 'h-yba-terrace',
            x: 22,
            y: 49,
            label: 'Garden Opening',
            targetViewpointId: 'yasmin-terrace',
          },
          {
            id: 'h-yba-bed',
            x: 85,
            y: 56,
            label: 'Return to Bedroom',
            targetViewpointId: 'yasmin-bedroom',
          },
        ],
        infoPins: [
          {
            id: 'i-yba-zellige',
            x: 56,
            y: 33,
            title: 'Pale Sage Zellige Wall',
            material: 'Glazed Clay Mosaic',
            detail:
              'Individually chiseled clay tiles create gentle shifts in tone and soft light reflections beneath the open skylight.',
          },
          {
            id: 'i-yba-tub',
            x: 54,
            y: 73,
            title: 'Freestanding Soaking Tub',
            material: 'Carved Limestone',
            detail:
              'Shaped from pale cream stone with rounded inner walls designed to retain warmth during quiet evening soaks.',
          },
        ],
      },
      {
        id: 'yasmin-terrace',
        areaLabel: 'Terrace',
        title: 'Sheer Canopy Overlooking the Palms',
        caption:
          'A private upper terrace dressed in sand-beige linen cushions, weathered terracotta, and quiet morning shade.',
        image: '/src/assets/images/room_suite_terrace_1798643099318.jpg',
        imageAlt:
          'Private sunlit Moroccan riad terrace with low sand-beige linen daybed under a billowing ivory canopy and olive tree in a terracotta planter',
        initialPanX: 0,
        hotspots: [
          {
            id: 'h-yt-bedroom',
            x: 11,
            y: 52,
            label: 'Enter Bedroom',
            targetViewpointId: 'yasmin-bedroom',
          },
          {
            id: 'h-yt-loggia',
            x: 88,
            y: 66,
            label: 'Visit Tea Loggia',
            targetViewpointId: 'yasmin-loggia',
          },
        ],
        infoPins: [
          {
            id: 'i-yt-daybed',
            x: 44,
            y: 64,
            title: 'Shaded Linen Daybed',
            material: 'Unbleached Cotton & Linen',
            detail:
              'Positioned beneath a billowing sheer canopy to invite slow reading, morning tea, and afternoon rest.',
          },
          {
            id: 'i-yt-olive',
            x: 78,
            y: 44,
            title: 'Sculptural Olive Planter',
            material: 'Hand-Thrown Terracotta',
            detail:
              'Breathable clay earthenware softens the limestone terrace and brings gentle movement with the breeze.',
          },
        ],
      },
      {
        id: 'yasmin-loggia',
        areaLabel: 'Tea Loggia',
        title: 'Open Garden Lounge',
        caption:
          'Shaded arched seating where herbal mint infusions are enjoyed beside hand-cut geometric stone floors.',
        image: '/src/assets/images/riad_luxury_lounge_1798562934137.jpg',
        imageAlt:
          'Sunlit Moroccan riad lounge salon opening onto garden with olive cushions, hammered brass tea tray, and zellige floor',
        initialPanX: 0,
        hotspots: [
          {
            id: 'h-yl-terrace',
            x: 24,
            y: 52,
            label: 'Upper Terrace',
            targetViewpointId: 'yasmin-terrace',
          },
          {
            id: 'h-yl-bed',
            x: 76,
            y: 55,
            label: 'Return to Bedroom',
            targetViewpointId: 'yasmin-bedroom',
          },
        ],
        infoPins: [
          {
            id: 'i-yl-tray',
            x: 52,
            y: 70,
            title: 'Hammered Brass Tea Service',
            material: 'Aged Brass & Hand-Blown Glass',
            detail:
              'Crafted for unhurried pours of fresh nana mint tea, orange blossom water, and seasonal dates.',
          },
        ],
      },
    ],
  },
  {
    id: 'suite-neroli',
    index: '02',
    name: 'Suite Neroli',
    subtitle: 'Private Hammam Concept · Demo Suite',
    summary:
      'Designed around water and steam — uniting a candlelit vaulted hammam chamber, warm treatment alcove, and sunlit soaking bath.',
    highlights: ['Vaulted Tadelakt Hammam', 'Quiet Bodywork Alcove', 'Overhead Skylight Bath'],
    viewpoints: [
      {
        id: 'neroli-hammam',
        areaLabel: 'Hammam',
        title: 'Candlelit Vaulted Steam Chamber',
        caption:
          'Curved waterproof lime walls hold soft radiant warmth while flickering beeswax light reflects across carved basins.',
        image: '/src/assets/images/riad_candlelit_hammam_1798562933839.jpg',
        imageAlt:
          'Candlelit Moroccan hammam interior with curved tadelakt alcove, marble basin, folded waffle towels, and gentle steam',
        initialPanX: 0,
        hotspots: [
          {
            id: 'h-nh-treatment',
            x: 78,
            y: 54,
            label: 'Treatment Alcove',
            targetViewpointId: 'neroli-treatment',
          },
          {
            id: 'h-nh-bath',
            x: 24,
            y: 56,
            label: 'Soaking Bath',
            targetViewpointId: 'neroli-bath',
          },
        ],
        infoPins: [
          {
            id: 'i-nh-basin',
            x: 51,
            y: 66,
            title: 'Carved Marble Basin',
            material: 'Warm Cream Marble',
            detail:
              'Paired with antique brass ladles for slow rinsing cycles between eucalyptus steam and mineral clay wraps.',
          },
        ],
      },
      {
        id: 'neroli-treatment',
        areaLabel: 'Treatment Room',
        title: 'Stillness After the Steam',
        caption:
          'Draped ivory linens, carved wood detail, and warmed argan oil create a calm setting for unhurried bodywork.',
        image: '/src/assets/images/ritual_massage_suite_1798561189164.jpg',
        imageAlt:
          'Serene Moroccan treatment suite with ivory linen massage table, amber argan oil bottle, and carved wood panel',
        initialPanX: 0,
        hotspots: [
          {
            id: 'h-nt-hammam',
            x: 20,
            y: 52,
            label: 'Enter Hammam',
            targetViewpointId: 'neroli-hammam',
          },
          {
            id: 'h-nt-bath',
            x: 82,
            y: 52,
            label: 'View Bath Alcove',
            targetViewpointId: 'neroli-bath',
          },
        ],
        infoPins: [
          {
            id: 'i-nt-oil',
            x: 55,
            y: 60,
            title: 'Warmed Botanical Oils',
            material: 'Amber Apothecary Glass',
            detail:
              'Cold-pressed argan oil and soft cedarwood notes anchor the restorative bodywork rituals showcased on this site.',
          },
        ],
      },
      {
        id: 'neroli-bath',
        areaLabel: 'Soaking Bath',
        title: 'Skylight Cooling & Rest',
        caption:
          'Following the warmth of the hammam, cool daylight across pale sage mosaic tiles invites gradual transition.',
        image: '/src/assets/images/room_suite_bathroom_1798643099479.jpg',
        imageAlt:
          'Bright luxury Moroccan suite bathroom with pale sage zellige wall, carved stone tub, and garden doorway',
        initialPanX: 0,
        hotspots: [
          {
            id: 'h-nb-hammam',
            x: 84,
            y: 55,
            label: 'Back to Hammam',
            targetViewpointId: 'neroli-hammam',
          },
        ],
        infoPins: [
          {
            id: 'i-nb-towels',
            x: 84,
            y: 72,
            title: 'Organic Cotton Linens',
            material: 'Heavyweight Ivory Waffle',
            detail:
              'Folded warm beside olive branches in ceramic stoneware for calm post-ritual comfort.',
          },
        ],
      },
    ],
  },
  {
    id: 'pavilion-sakina',
    index: '03',
    name: 'Pavilion Sakina',
    subtitle: 'Garden Sanctuary Concept · Demo Suite',
    summary:
      'An expansive pavilion concept celebrating open sky, reflecting water, hand-cut zellige fountains, and peaceful tea rituals.',
    highlights: ['Reflecting Courtyard Pool', 'Zellige Wall Fountain', 'Private Pergola Terrace', 'Tea Salon'],
    viewpoints: [
      {
        id: 'pavilion-courtyard',
        areaLabel: 'Courtyard Pool',
        title: 'Still Water & Soft Archways',
        caption:
          'The central pavilion view pairs calm architectural geometry with sunlit limestone and dappled olive shade.',
        image: '/src/assets/images/hero_soft_moroccan_sanctuary_1798637962661.jpg',
        imageAlt:
          'Sunlit contemporary Moroccan riad sanctuary courtyard with calm reflecting pool, curved plaster arches, and gentle greenery',
        initialPanX: 0,
        hotspots: [
          {
            id: 'h-pc-fountain',
            x: 24,
            y: 55,
            label: 'Fountain Garden',
            targetViewpointId: 'pavilion-fountain',
          },
          {
            id: 'h-pc-terrace',
            x: 78,
            y: 44,
            label: 'Upper Terrace',
            targetViewpointId: 'pavilion-terrace',
          },
        ],
        infoPins: [
          {
            id: 'i-pc-arch',
            x: 52,
            y: 34,
            title: 'Contemporary Archway Rhythm',
            material: 'Warm Lime Render',
            detail:
              'Softened traditional Moroccan arches frame sunlight and open sightlines across still courtyard water.',
          },
        ],
      },
      {
        id: 'pavilion-fountain',
        areaLabel: 'Zellige Garden',
        title: 'Echo of Water & Olive Shade',
        caption:
          'A quiet corner framed by olive-and-ivory zellige work where gentle trickling water hushes the outside city.',
        image: '/src/assets/images/riad_zellige_courtyard_1798562933243.jpg',
        imageAlt:
          'Sunlit Marrakech riad courtyard corner with pale olive zellige wall fountain and carved arch',
        initialPanX: 0,
        hotspots: [
          {
            id: 'h-pf-pool',
            x: 76,
            y: 56,
            label: 'Courtyard Pool',
            targetViewpointId: 'pavilion-courtyard',
          },
          {
            id: 'h-pf-salon',
            x: 28,
            y: 62,
            label: 'Tea Salon',
            targetViewpointId: 'pavilion-salon',
          },
        ],
        infoPins: [
          {
            id: 'i-pf-mosaic',
            x: 50,
            y: 46,
            title: 'Zellige Wall Fountain',
            material: 'Hand-Cut Glazed Tile',
            detail:
              'Subtle olive and bone tones harmonize with mature foliage while softening afternoon light.',
          },
        ],
      },
      {
        id: 'pavilion-terrace',
        areaLabel: 'Terrace',
        title: 'Private Sun Canopy',
        caption:
          'Elevated above the garden canopy for quiet mornings, reading, and golden-hour breezes.',
        image: '/src/assets/images/room_suite_terrace_1798643099318.jpg',
        imageAlt:
          'Private sunlit Moroccan riad terrace with low linen daybed and olive tree in terracotta pot',
        initialPanX: 0,
        hotspots: [
          {
            id: 'h-pt-pool',
            x: 16,
            y: 52,
            label: 'Down to Pool',
            targetViewpointId: 'pavilion-courtyard',
          },
        ],
        infoPins: [
          {
            id: 'i-pt-pergola',
            x: 42,
            y: 28,
            title: 'Breezy Ivory Canopy',
            material: 'Sheer Natural Voile',
            detail:
              'Filters intense Marrakech sun into calm diffused light across the daybed and limestone deck.',
          },
        ],
      },
      {
        id: 'pavilion-salon',
        areaLabel: 'Tea Salon',
        title: 'Quiet Rose & Mint Ceremony',
        caption:
          'An intimate interior pause prepared with dried damask petals, warm tea glassware, and unbleached textiles.',
        image: '/src/assets/images/sanctuary_tea_salon_1798561190142.jpg',
        imageAlt:
          'Peaceful riad tea salon with brushed brass tray, amber tea glasses, and dried damask rose petals',
        initialPanX: 0,
        hotspots: [
          {
            id: 'h-ps-fountain',
            x: 24,
            y: 52,
            label: 'Fountain Garden',
            targetViewpointId: 'pavilion-fountain',
          },
          {
            id: 'h-ps-pool',
            x: 78,
            y: 52,
            label: 'Courtyard Pool',
            targetViewpointId: 'pavilion-courtyard',
          },
        ],
        infoPins: [
          {
            id: 'i-ps-rose',
            x: 54,
            y: 66,
            title: 'Damask Rose Infusion',
            material: 'Dadès Valley Botanicals',
            detail:
              'Fragrant petals harvested in southern Morocco complement fresh nana mint infusions served after spa rituals.',
          },
        ],
      },
    ],
  },
];
