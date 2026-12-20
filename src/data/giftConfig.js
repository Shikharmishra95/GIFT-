// ============================================================================
// PERSONALIZED FOR SHIVA & KHUSHI — ALL REAL PHOTOS & BACKGROUND SONG INTEGRATED
// ============================================================================

export const giftConfig = {
  senderName: 'Shiva',
  recipientName: 'Khushi',

  // Real edited photos used as soft blurred background across the website
  ambientPhotos: [
    '/photos/real-6.jpg',
    '/photos/real-4.jpg',
    '/photos/real-1.jpg',
    '/photos/real-2.jpg',
    '/photos/real-3.jpg',
    '/photos/real-5.jpg',
  ],

  audio: {
    backgroundSongUrl: '/audio/background-song.mp3',
  },

  intro: {
    giftLabel: 'For you, Khushi.',
    giftHint: 'tap to open',
    storyHeading: 'From me to you.',
    storySubheading: 'This is how much I love you.',
    coupleIllustration: '/photos/real-hero.jpg',
    quoteLine1: [
      { text: 'In your ', color: 'inherit' },
      { text: 'smile', color: '#C8234D', bold: true },
      { text: ', I found my ', color: 'inherit' },
      { text: 'peace', color: '#277C5D', bold: true },
      { text: '.', color: 'inherit' },
    ],
    quoteLine2: [
      { text: 'In your ', color: 'inherit' },
      { text: 'love', color: '#D93B6B', bold: true },
      { text: ', I found my ', color: 'inherit' },
      { text: 'home', color: '#B86A1E', bold: true },
      { text: '.', color: 'inherit' },
    ],
  },

  // Polaroid Collage featuring your real edited photos
  polaroids: [
    {
      id: 1,
      src: '/photos/real-1.jpg',
      caption: 'That look that steals my heart',
      rotate: -6,
      offsetX: -10,
      offsetY: 0,
    },
    {
      id: 2,
      src: '/photos/real-2.jpg',
      caption: 'My favorite smile in the world',
      rotate: 5,
      offsetX: 12,
      offsetY: 14,
    },
    {
      id: 3,
      src: '/photos/real-3.jpg',
      caption: 'Safe right in my arms',
      rotate: -4,
      offsetX: -8,
      offsetY: -4,
    },
    {
      id: 4,
      src: '/photos/real-4.jpg',
      caption: 'My favorite moment ever',
      rotate: 6,
      offsetX: 10,
      offsetY: 10,
    },
  ],

  collageHeading: 'See what Shiva built for you',

  bowGame: {
    topPrompt: 'someone made this, just for you',
    revealQuote: 'Still you. Always you.',
    signature: '— Shiva',
  },

  calligraphy: {
    topLine: 'this one is for you...',
    mainPhrase: 'I Love You',
    bottomLine: 'to the best thing that ever happened to me',
  },

  heartTree: {
    topTag: 'made for you, by hand',
    mainTitle: 'I love you',
    subtitle: 'and every ordinary day with you',
  },

  museum: {
    titlePrefix: 'Shiva built you a',
    titleHighlight: 'museum.',
    rule: "Knock three times. That's the rule.",
    plaqueTitle: 'The Museum of Khushi',
    plaqueSubtitle: 'one visitor only',
    welcomeTitle: 'Come in, Khushi.',
    welcomeSubtitle: '5 rooms, and every one of them is about you.',
  },

  // Room 1: Scratch Gallery with ALL 6 real edited photos
  galleryExhibits: [
    {
      id: 1,
      src: '/photos/real-6.jpg',
      title: 'Us, Just Being Us',
      subtitle: 'Exhibit 1 · From the Shiva Collection',
    },
    {
      id: 2,
      src: '/photos/real-1.jpg',
      title: 'The Way You Look At Me',
      subtitle: 'Exhibit 2 · From the Shiva Collection',
    },
    {
      id: 3,
      src: '/photos/real-4.jpg',
      title: 'My Favorite Kiss',
      subtitle: 'Exhibit 3 · From the Shiva Collection',
    },
    {
      id: 4,
      src: '/photos/real-2.jpg',
      title: 'Brightest Smile',
      subtitle: 'Exhibit 4 · From the Shiva Collection',
    },
    {
      id: 5,
      src: '/photos/real-3.jpg',
      title: 'Warmest Hug',
      subtitle: 'Exhibit 5 · From the Shiva Collection',
    },
    {
      id: 6,
      src: '/photos/real-5.jpg',
      title: 'Always By My Side',
      subtitle: 'Exhibit 6 · From the Shiva Collection',
    },
  ],

  // Room 2: 3x3 Puzzle uses 1:1 cropped cheek-kiss photo
  puzzlePhoto: '/photos/puzzle-kiss.jpg',

  // Room 3: The Note Wall
  notes: [
    {
      id: 1,
      label: 'Note 1',
      icon: '★',
      color: '#FFF6F8',
      accent: '#D93B6B',
      text: 'You somehow make every bad day better just by looking at me like that.',
    },
    {
      id: 2,
      label: 'Note 2',
      icon: '♡',
      color: '#FFF8F0',
      accent: '#C96B2C',
      text: "You always know when I'm pretending I'm okay, even when I say nothing.",
    },
    {
      id: 3,
      label: 'Note 3',
      icon: '✿',
      color: '#F6FAFF',
      accent: '#4F6CD9',
      text: 'You laugh at my worst jokes anyway, and that smile is my favorite sight.',
    },
    {
      id: 4,
      label: 'Note 4',
      icon: '✦',
      color: '#F9F5FF',
      accent: '#8748D6',
      text: 'Being with you feels like home — peaceful, warm, and completely mine.',
    },
  ],

  // Room 4: The Reading Room
  letter: {
    greeting: 'Hey Khushi ❤️',
    paragraphs: [
      "I don't think I tell you this enough, but having you in my life has been the best thing that's ever happened to me.",
      "Thank you for being patient with me, making me laugh, holding onto me in every mood, and loving me even on the days I'm difficult.",
      "Every picture of us reminds me how lucky I am. No matter how busy life gets, remember one thing — you'll always be my favorite person.",
      'I love you more than words can ever explain. ❤️',
    ],
    signOff: '— Shiva',
  },

  // Room 5: Promises & Final Keepsake Card
  promises: [
    { id: 1, icon: '❤️', text: 'Always make time for us.' },
    { id: 2, icon: '🫶', text: 'Never stop choosing you.' },
    { id: 3, icon: '🌸', text: 'Celebrate every little win with you.' },
    { id: 4, icon: '🏡', text: 'Keep making you feel safe with me.' },
  ],

  keepsake: {
    headline: 'I love you, Khushi',
    coupleLine: 'Khushi & Shiva',
    photo: '/photos/real-6.jpg',
    quote: '“You somehow make every bad day better.”',
    footerTag: 'made by hand, for one person',
  },

  starterDreams: [
    {
      id: 'starter-trip-1',
      category: 'trips',
      title: 'First Mountain Trip Together',
      targetDate: 'Next Winter',
      author: 'Shiva ♡',
      color: '#FFF4F7',
      createdAt: '20 Dec 2026',
      achieved: false,
      details: [
        { label: 'With & Vibe', value: 'Just us two, warm hoodies, bonfire & starry sky' },
        { label: 'Must Do', value: 'Drink hot chai in the cold & take Polaroids together' },
      ],
    },
    {
      id: 'starter-marriage-1',
      category: 'marriage',
      title: 'Our Dream Shaadi Day',
      targetDate: 'Forever',
      author: 'Shiva ♡',
      color: '#FFF7EE',
      createdAt: '20 Dec 2026',
      achieved: false,
      details: [
        { label: 'How & Where', value: 'Warm sunset fairy-lights wedding with only our favorite people' },
        { label: 'Khushi Wears', value: 'Deep crimson lehenga & that priceless smile' },
        { label: 'Shiva Wears', value: 'Ivory sherwani matching your dupatta' },
        { label: 'Must Do', value: 'A quiet first-look before pheras & handwritten vows' },
      ],
    },
  ],
}
