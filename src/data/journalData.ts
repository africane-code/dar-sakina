export interface JournalStory {
  id: string;
  issueNumber: string;
  category: string;
  readTime: string;
  title: string;
  subtitle: string;
  intro: string;
  pullQuote: string;
  paragraphs: string[];
  closingNote: string;
  image: string;
  imageAlt: string;
  locationNote: string;
}

export const JOURNAL_STORIES: JournalStory[] = [
  {
    id: 'art-of-slow-mornings',
    issueNumber: '01',
    category: 'Slow Living',
    readTime: '4 min read',
    title: 'The Art of Slow Mornings',
    subtitle: 'Quiet light, warm linen, and the gentle cadence of a Moroccan dawn.',
    intro:
      'Before the city stirs into rhythm, morning arrives softly across pale lime-plaster walls — carried by birdsong, cooling stone, and the quiet warmth of a first cup of tea.',
    pullQuote:
      '“Stillness is rarely found by stepping away from the day; it begins in how gently you enter it.”',
    paragraphs: [
      'In traditional Moroccan homes, the earliest hours belong to shade and breeze. Terraces cool overnight beneath desert skies, holding a crisp serenity that lasts until mid-morning. Opening a cedar shutter lets filtered light trace delicate lattice patterns across unbleached linen and hand-cut stone.',
      'There is little urgency here. Breakfast unfolds without hurry — warm flatbread broken by hand, raw honey gathered from wildflower slopes, and a quiet pause while steam rises above a ceramic cup. Even five unhurried minutes on a sunlit ledge changes the pace of everything that follows.',
      'Slow mornings remind us that calm is built from modest, sensory details: natural fibers against skin, fresh air moving through an open courtyard, and the decision to notice light as it shifts quietly from pale rose to soft gold.',
    ],
    closingNote:
      'An editorial reflection on slow living inspired by peaceful mornings across Morocco.',
    image: '/src/assets/images/journal_slow_mornings_1798641450729.jpg',
    imageAlt:
      'Sunlit Moroccan riad rooftop terrace in early morning with unbleached linen bedding, olive branch shadows, and a steaming cup of tea',
    locationNote: 'Morning Study · Cultural Essay',
  },
  {
    id: 'rituals-of-serenity',
    issueNumber: '02',
    category: 'Wellness Heritage',
    readTime: '5 min read',
    title: 'Rituals of Serenity',
    subtitle: 'Timeless Moroccan bathing traditions shaped by earth, steam, and botanical craft.',
    intro:
      'For centuries, the hammam has been far more than a place of cleansing — it is a restorative cultural pause rooted in warmth, simplicity, and natural ingredients.',
    pullQuote:
      '“Water, mineral clay, olive oil, and patience: every element carries the quiet wisdom of the landscape.”',
    paragraphs: [
      'Across Morocco, traditional bathing rituals follow an unhurried sequence. Warm steam gently softens the body, creating space for deep breath before dark olive soap prepared with eucalyptus is massaged over the skin.',
      'Following exfoliation with a woven kessa cloth, mineral-rich rhassoul clay drawn from the foothills of the Atlas Mountains is mixed with water or floral distillates. Rather than rushing toward an outcome, each step asks for warmth, repetition, and quiet attention.',
      'What endures most across generations is the feeling afterward: cooled skin, unhurried conversation or welcome silence, and a renewed sense of ease carried long after stepping back into daylight.',
    ],
    closingNote:
      'A cultural look at traditional Moroccan wellness objects and bathing heritage.',
    image: '/src/assets/images/journal_rituals_serenity_1798641451036.jpg',
    imageAlt:
      'Still life on pale travertine stone showing natural kessa glove, green olive soap, dried eucalyptus stems, rhassoul clay bowl, antique brass cup, and cream towel',
    locationNote: 'Heritage Essay · Botanical Traditions',
  },
  {
    id: 'hidden-corners-of-morocco',
    issueNumber: '03',
    category: 'Travel & Culture',
    readTime: '4 min read',
    title: 'Hidden Corners of Morocco',
    subtitle: 'Quiet archways, sun-bleached lanes, and gardens discovered beyond the main path.',
    intro:
      'Beyond the famed squares and bustling souks lies another Morocco — hushed courtyards behind weathered timber doors, stone steps shaded by olive branches, and stillness framed by curved plaster arches.',
    pullQuote:
      '“To wander without a strict map is to notice the softer geometry of a place — shadows lengthening on limewash, and scent drifting around a bend.”',
    paragraphs: [
      'From sheltered village terraces in the High Atlas to windswept coastal alleys facing the Atlantic, Morocco reveals its quietest beauty when explored at walking pace. Hand-built adobe walls absorb afternoon warmth, turning narrow passageways into cool sanctuaries of light and shadow.',
      'Around unexpected turns sit small courtyard gardens where pale bougainvillea climbs toward the sky and terracotta vessels hold ancient olive trees. Time seems to slow beside worn stone steps and the gentle echo of distant footsteps.',
      'These overlooked spaces reflect an enduring architectural philosophy: beauty held inward, revealed patiently to those willing to pause, listen, and look closely.',
    ],
    closingNote:
      'Notes on quiet Moroccan architecture, landscapes, and unhurried travel.',
    image: '/src/assets/images/journal_hidden_corners_1798641451769.jpg',
    imageAlt:
      'Quiet sun-bleached Moroccan plaster archway leading to worn stone steps, potted olive trees, and pale blush bougainvillea in dappled light',
    locationNote: 'Field Notes · Architectural Discovery',
  },
  {
    id: 'a-taste-of-sakina',
    issueNumber: '04',
    category: 'Hospitality',
    readTime: '4 min read',
    title: 'A Taste of Sakina',
    subtitle: 'Fresh nana mint tea, seasonal harvest plates, and the grace of Moroccan hospitality.',
    intro:
      'In Moroccan culture, offering a glass of warm mint tea is an invitation to stay — to set aside haste, share what is in season, and feel genuinely welcomed.',
    pullQuote:
      '“Hospitality is measured not in ceremony alone, but in the warmth with which a table is prepared and unhurried time is offered.”',
    paragraphs: [
      'Poured from height in a slender silver or brass teapot, amber tea lands softly in clear glass to create delicate foam while releasing the bright aroma of crushed nana mint. Each glass marks the natural rhythm of conversation.',
      'Beside the tea tray, seasonal simplicity takes center stage: ripe halved figs glistening with raw golden honeycomb, toasted almonds, warm rustic flatbread, and fragrant hints of orange blossom or dried damask rose petals.',
      'Shared under dappled courtyard shade, these familiar flavors speak of generosity passed down through homes and regions — reminding us how deeply nourishment and serenity belong together.',
    ],
    closingNote:
      'A celebration of Moroccan culinary heritage, tea rituals, and timeless welcome.',
    image: '/src/assets/images/journal_taste_sakina_1798641452119.jpg',
    imageAlt:
      'Sunlit linen garden table with slender brass teapot, clear glasses of fresh mint tea, halved ripe figs, golden honeycomb, almonds, and rustic flatbread',
    locationNote: 'Table Essay · Tea & Hospitality',
  },
];
