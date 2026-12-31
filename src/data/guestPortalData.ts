export interface GuestStayDetails {
  portalTitle: string;
  guestName: string;
  welcomeMessage: string;
  suiteName: string;
  suiteSubtitle: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  status: string;
  reference: string;
  arrivalNote: string;
  welcomeImage: string;
  welcomeImageAlt: string;
  suiteImage: string;
  suiteImageAlt: string;
}

export type ExperienceActionLabel = 'Request' | 'Explore';

export interface PortalExperience {
  id: string;
  index: string;
  title: string;
  category: string;
  timing: string;
  location: string;
  actionLabel: ExperienceActionLabel;
  description: string;
  confirmationTitle: string;
  confirmationMessage: string;
  defaultDayId: string;
  defaultTime: string;
  image: string;
  imageAlt: string;
}

export interface ItineraryItem {
  id: string;
  time: string;
  title: string;
  location: string;
  note: string;
  category: string;
  sourceExperienceId?: string;
}

export interface ItineraryDay {
  id: string;
  label: string;
  dateLabel: string;
  theme: string;
  items: ItineraryItem[];
}

export const GUEST_STAY: GuestStayDetails = {
  portalTitle: 'The Sakina Guest Portal',
  guestName: 'Ms. Amira',
  welcomeMessage:
    'Everything within the courtyard is being prepared for your quiet arrival. Browse your stay summary, request tailored riad rituals, and shape the gentle rhythm of your days in Marrakech.',
  suiteName: 'The Serenity Suite',
  suiteSubtitle: 'Garden Wing · Upper Terrace',
  checkIn: '12 June 2027',
  checkOut: '15 June 2027',
  nights: 3,
  guests: 2,
  status: 'DEMO CONFIRMATION',
  reference: 'DSK-2027-0612',
  arrivalNote: 'Preferred check-in from 14:00 · Orange blossom tea awaits in the courtyard.',
  welcomeImage: '/src/assets/images/riad_zellige_courtyard_1798562933243.jpg',
  welcomeImageAlt:
    'Sunlit Dar Sakina courtyard corner with hand-cut olive zellige wall fountain, carved plaster archway, and potted olive tree',
  suiteImage: '/src/assets/images/room_suite_bedroom_1798643099740.jpg',
  suiteImageAlt:
    'The Serenity Suite bedroom with curved ivory tadelakt arch, draped linen bed, travertine bedside tables, and courtyard light',
};

export const PORTAL_EXPERIENCES: PortalExperience[] = [
  {
    id: 'spa-ritual',
    index: '01',
    title: 'Spa Ritual',
    category: 'Hammam & Bodywork',
    timing: '75 min · Private Suite',
    location: 'Vaulted Tadelakt Hammam',
    actionLabel: 'Request',
    description:
      'Settle into eucalyptus steam, aged black olive soap, Atlas rhassoul clay, and warm neroli hydrosol at an unhurried pace.',
    confirmationTitle: 'Spa Ritual request noted',
    confirmationMessage:
      'Your demo request for the private Spa Ritual has been recorded for Ms. Amira’s stay. No real reservation or charge has been created.',
    defaultDayId: 'day-2',
    defaultTime: '15:30',
    image: '/src/assets/images/ritual_tadelakt_hammam_1798561189213.jpg',
    imageAlt:
      'Sunlit pale tadelakt hammam suite with antique brass vessel and folded ivory linen towels',
  },
  {
    id: 'moroccan-breakfast',
    index: '02',
    title: 'Moroccan Breakfast',
    category: 'Morning Table',
    timing: '08:00 – 10:30',
    location: 'Shaded Terrace or Courtyard',
    actionLabel: 'Request',
    description:
      'Warm msemen, Atlas wildflower honey, fresh seasonal figs, pressed citrus, and freshly steeped nana mint served where sunlight falls.',
    confirmationTitle: 'Moroccan Breakfast preference noted',
    confirmationMessage:
      'Your demo request for morning courtyard breakfast has been noted for 2 guests. This is a front-end preview with no real kitchen booking.',
    defaultDayId: 'day-2',
    defaultTime: '09:00',
    image: '/src/assets/images/journal_slow_mornings_1798641450729.jpg',
    imageAlt:
      'Sunlit Moroccan riad terrace in early morning with unbleached linen, olive branch shadows, and warm tea',
  },
  {
    id: 'private-dining',
    index: '03',
    title: 'Private Dining',
    category: 'Evening Supper',
    timing: '20:00 · Candlelit Setting',
    location: 'Upper Linen Canopy Terrace',
    actionLabel: 'Request',
    description:
      'An intimate seasonal menu of saffron-scented tagine, citrus salads, and damask rose pastries beneath quiet brass lantern light.',
    confirmationTitle: 'Private Dining request noted',
    confirmationMessage:
      'Your demo request for an intimate rooftop dinner for Ms. Amira and guest has been recorded for preview only. No real dining reservation was placed.',
    defaultDayId: 'day-3',
    defaultTime: '20:00',
    image: '/src/assets/images/journal_taste_sakina_1798641452119.jpg',
    imageAlt:
      'Warm sunlit Moroccan table arrangement with ceramic vessels, botanical infusions, and natural linen',
  },
  {
    id: 'guided-discovery',
    index: '04',
    title: 'Guided Discovery',
    category: 'Cultural Walk',
    timing: '2.5 hrs · Private Guide',
    location: 'Old Medina & Hidden Gardens',
    actionLabel: 'Explore',
    description:
      'A calm morning stroll beyond the busy thoroughfares to discover carved cedar doorways, botanical apothecaries, and artisan studios.',
    confirmationTitle: 'Guided Discovery preview opened',
    confirmationMessage:
      'You are viewing a sample cultural walk curated around quiet architectural corners in Marrakech. Add it to your demo itinerary to preview your day.',
    defaultDayId: 'day-3',
    defaultTime: '10:30',
    image: '/src/assets/images/journal_hidden_corners_1798641451769.jpg',
    imageAlt:
      'Quiet sunlit Moroccan archway leading into a serene plaster lane with olive greenery',
  },
];

export const INITIAL_ITINERARY: ItineraryDay[] = [
  {
    id: 'day-1',
    label: 'Day 1',
    dateLabel: '12 June 2027',
    theme: 'Arrival & Stillness',
    items: [
      {
        id: 'it-1-1',
        time: '14:00',
        title: 'Private Arrival & Courtyard Welcome',
        location: 'Main Riad Courtyard',
        note: 'Unbleached linen cool towel and chilled orange blossom infusion beside the fountain.',
        category: 'Arrival',
      },
      {
        id: 'it-1-2',
        time: '15:00',
        title: 'Check-In to The Serenity Suite',
        location: 'Garden Wing · Upper Terrace',
        note: 'Unpack at leisure and step onto your shaded private daybed.',
        category: 'Stay',
      },
      {
        id: 'it-1-3',
        time: '18:30',
        title: 'Golden Hour Mint Tea Pause',
        location: 'Garden Loggia',
        note: 'Fresh nana mint, dried Dadès rosebuds, and dates as evening cools the limestone.',
        category: 'Ritual',
      },
    ],
  },
  {
    id: 'day-2',
    label: 'Day 2',
    dateLabel: '13 June 2027',
    theme: 'Water, Steam & Calm',
    items: [
      {
        id: 'it-2-1',
        time: '09:00',
        title: 'Slow Courtyard Breakfast',
        location: 'Shaded Fountain Terrace',
        note: 'Warm flatbread, mountain honey, fresh figs, and citrus pressed to order.',
        category: 'Dining',
      },
      {
        id: 'it-2-2',
        time: '13:00',
        title: 'Quiet Reading by the Reflecting Pool',
        location: 'Central Sanctuary',
        note: 'Shaded loungers reserved for unhurried afternoon rest.',
        category: 'Leisure',
      },
      {
        id: 'it-2-3',
        time: '16:00',
        title: 'Royal Beldi Hammam Preview',
        location: 'Private Tadelakt Suite',
        note: 'Suggested 75-minute eucalyptus steam and Atlas clay purification.',
        category: 'Spa',
      },
    ],
  },
  {
    id: 'day-3',
    label: 'Day 3',
    dateLabel: '14 June 2027',
    theme: 'Discovery & Candlelight',
    items: [
      {
        id: 'it-3-1',
        time: '08:30',
        title: 'Upper Terrace Breakfast',
        location: 'The Serenity Suite Terrace',
        note: 'Morning light across the palms before stepping out.',
        category: 'Dining',
      },
      {
        id: 'it-3-2',
        time: '10:30',
        title: 'Architectural Walk & Artisan Studios',
        location: 'Historic Medina Quarter',
        note: 'Optional private exploration of quiet courtyards and copper workshops.',
        category: 'Discovery',
      },
      {
        id: 'it-3-3',
        time: '20:00',
        title: 'Candlelit Private Supper',
        location: 'Rooftop Canopy',
        note: 'Optional seasonal tasting menu illuminated by warm brass lanterns.',
        category: 'Dining',
      },
    ],
  },
  {
    id: 'day-4',
    label: 'Day 4',
    dateLabel: '15 June 2027',
    theme: 'Unrushed Farewell',
    items: [
      {
        id: 'it-4-1',
        time: '09:00',
        title: 'Final Morning Infusion & Pastry',
        location: 'Tea Salon',
        note: 'One quiet hour overlooking the courtyard olive trees.',
        category: 'Dining',
      },
      {
        id: 'it-4-2',
        time: '12:00',
        title: 'Demo Check-Out',
        location: 'Main Courtyard Door',
        note: 'Sample departure moment for Ms. Amira’s three-night stay concept.',
        category: 'Stay',
      },
    ],
  },
];
