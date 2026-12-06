// I Ching 16 Elements and Body Connections
// Mapping between trigrams, elements, and human/social bodies

export interface IChingElement {
  number: number;
  name: string;
  chinese: string;
  symbol: string;
  trigram: string;
  element: string;
  quality: string;
  bodyConnection: string;
  chakraLink: string;
  socialAge: string;
  description: string;
}

// 16 primary I Ching concepts mapped to body systems
export const iChingElements: IChingElement[] = [
  {
    number: 1,
    name: 'Heaven',
    chinese: '乾 Qián',
    symbol: '☰',
    trigram: '|||',
    element: 'Pure Yang',
    quality: 'Creative Force',
    bodyConnection: 'Crown/Head',
    chakraLink: 'Y - Sahasrara',
    socialAge: 'Universal Consciousness',
    description: 'The creative principle, pure yang energy, ultimate unity'
  },
  {
    number: 2,
    name: 'Earth',
    chinese: '坤 Kūn',
    symbol: '☷',
    trigram: '- - -',
    element: 'Pure Yin',
    quality: 'Receptive Force',
    bodyConnection: 'Root/Base',
    chakraLink: 'I - Muladhara',
    socialAge: 'Tribal Foundation',
    description: 'The receptive principle, pure yin energy, grounding'
  },
  {
    number: 3,
    name: 'Thunder',
    chinese: '震 Zhèn',
    symbol: '☳',
    trigram: '|--',
    element: 'Wood - Movement',
    quality: 'Arousing',
    bodyConnection: 'Legs/Motion',
    chakraLink: 'O - Movement',
    socialAge: 'Agricultural Revolution',
    description: 'Arousing movement, sudden action, growth'
  },
  {
    number: 4,
    name: 'Water',
    chinese: '坎 Kǎn',
    symbol: '☵',
    trigram: '-|-',
    element: 'Water - Flow',
    quality: 'Abysmal',
    bodyConnection: 'Fluids/Emotions',
    chakraLink: 'O - Svadhisthana',
    socialAge: 'Emotional Societies',
    description: 'Danger and depth, flowing emotions, adaptability'
  },
  {
    number: 5,
    name: 'Mountain',
    chinese: '艮 Gèn',
    symbol: '☶',
    trigram: '|--',
    element: 'Earth - Stillness',
    quality: 'Keeping Still',
    bodyConnection: 'Spine/Structure',
    chakraLink: 'I - Stability',
    socialAge: 'Monastic Stillness',
    description: 'Stillness, meditation, keeping still'
  },
  {
    number: 6,
    name: 'Wind',
    chinese: '巽 Xùn',
    symbol: '☴',
    trigram: '--I',
    element: 'Wood - Penetrating',
    quality: 'Gentle',
    bodyConnection: 'Breath/Lungs',
    chakraLink: 'E - Anahata',
    socialAge: 'Cultural Spread',
    description: 'Gentle penetration, gradual influence, breath'
  },
  {
    number: 7,
    name: 'Fire',
    chinese: '離 Lí',
    symbol: '☲',
    trigram: '|-|',
    element: 'Fire - Clarity',
    quality: 'Clinging',
    bodyConnection: 'Heart/Solar Plexus',
    chakraLink: 'A - Manipura',
    socialAge: 'Imperial Power',
    description: 'Clinging light, clarity, illumination'
  },
  {
    number: 8,
    name: 'Lake',
    chinese: '兌 Duì',
    symbol: '☱',
    trigram: '--I',
    element: 'Metal - Joy',
    quality: 'Joyous',
    bodyConnection: 'Mouth/Expression',
    chakraLink: 'Z - Vishuddha',
    socialAge: 'Communication Era',
    description: 'Joyous expression, communication, pleasure'
  },
  {
    number: 9,
    name: 'Creative Metal',
    chinese: '金 Jīn',
    symbol: '⚙',
    trigram: 'Metal',
    element: 'Metal - Structure',
    quality: 'Precision',
    bodyConnection: 'Bones/Framework',
    chakraLink: 'X - Metal aspect',
    socialAge: 'Industrial Age',
    description: 'Metal structure, machines, precision'
  },
  {
    number: 10,
    name: 'Aether Space',
    chinese: '氣 Qì',
    symbol: '◯',
    trigram: 'Void',
    element: 'Aether - Medium',
    quality: 'Connecting',
    bodyConnection: 'Nervous System',
    chakraLink: 'X - Aether aspect',
    socialAge: 'Information Age',
    description: 'Connecting medium, information flow, communication'
  },
  {
    number: 11,
    name: 'Void Space',
    chinese: '虛 Xū',
    symbol: '⊙',
    trigram: 'Emptiness',
    element: 'Space - Container',
    quality: 'Non-local',
    bodyConnection: 'Consciousness Field',
    chakraLink: 'X - Space aspect',
    socialAge: 'Quantum Age',
    description: 'Empty space, non-locality, pure potential'
  },
  {
    number: 12,
    name: 'Light Vision',
    chinese: '光 Guāng',
    symbol: '☀',
    trigram: 'Radiance',
    element: 'Light - Perception',
    quality: 'Seeing',
    bodyConnection: 'Eyes/Third Eye',
    chakraLink: 'X - Ajna',
    socialAge: 'Visual Media Age',
    description: 'Light of perception, vision, insight'
  },
  {
    number: 13,
    name: 'Sound Wave',
    chinese: '聲 Shēng',
    symbol: '〰',
    trigram: 'Vibration',
    element: 'Sound - Expression',
    quality: 'Resonating',
    bodyConnection: 'Throat/Voice',
    chakraLink: 'Z - Vishuddha',
    socialAge: 'Linguistic Age',
    description: 'Sound vibration, expression, resonance'
  },
  {
    number: 14,
    name: 'Time Flow',
    chinese: '時 Shí',
    symbol: '⏳',
    trigram: 'Sequence',
    element: 'Time - Change',
    quality: 'Flowing',
    bodyConnection: 'Temporal Body',
    chakraLink: 'Temporal aspect',
    socialAge: 'Historical Age',
    description: 'Time flow, change, sequence'
  },
  {
    number: 15,
    name: 'Spirit Essence',
    chinese: '神 Shén',
    symbol: '✧',
    trigram: 'Transcendent',
    element: 'Spirit - Unity',
    quality: 'Integrating',
    bodyConnection: 'Spiritual Body',
    chakraLink: 'Y - Sahasrara',
    socialAge: 'Spiritual Unity',
    description: 'Spirit essence, integration, transcendence'
  },
  {
    number: 16,
    name: 'Matter Form',
    chinese: '質 Zhì',
    symbol: '◼',
    trigram: 'Solid',
    element: 'Matter - Form',
    quality: 'Manifesting',
    bodyConnection: 'Physical Body',
    chakraLink: 'I - Material',
    socialAge: 'Material Age',
    description: 'Physical matter, form, manifestation'
  }
];

// Body fractal levels
export const bodyLevels = {
  material: {
    name: 'Material Body',
    description: 'Physical structure - bones, flesh, organs',
    elements: ['Earth', 'Water', 'Fire', 'Air'],
    letters: ['I', 'O', 'A', 'E']
  },
  spiritual: {
    name: 'Spiritual Body',
    description: 'Energy structure - chakras, meridians, aura',
    elements: ['Aether', 'Light', 'Consciousness'],
    letters: ['Z', 'X', 'Y']
  },
  elemental: {
    name: 'Elemental Body',
    description: 'Five element system - traditional correspondences',
    elements: ['Earth', 'Water', 'Fire', 'Metal', 'Wood'],
    iChing: [2, 4, 7, 9, 3]
  },
  temporal: {
    name: 'Temporal Body',
    description: 'Movement through time - hands and feet',
    aspects: ['Hands (yang)', 'Feet (yin)'],
    letters: ['xyz (hands)', 'ioae (feet)']
  },
  robotic: {
    name: 'Robotic/Machine Body',
    description: 'The scientific-robotic chakra - Machina ex Human',
    aspects: ['Space (Yang)', 'Aether (Tao)', 'Metal (Yin)'],
    letter: 'X (zXy notation)',
    traditions: ['Hindu', 'Buddhist', 'Taoist', 'Platonic', 'Viking', 'Confucian']
  }
};

// Social fractal mapping
export const socialFractals = {
  individual: 'Personal chakra system - microcosm',
  family: 'Family dynamics - small group fractal',
  tribe: 'Tribal structure - community level',
  society: 'Societal ages - civilization level',
  planetary: 'Global consciousness - macrocosm',
  universal: 'Cosmic unity - transcendent level'
};
