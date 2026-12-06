// Core Chakra and Element Data Structures

export interface ChakraElement {
  letter: string; // IOAEZXY
  name: string;
  sanskrit?: string;
  plato?: string;
  taoist?: string;
  buddhist?: string;
  viking?: string;
  color: string;
  description: string;
  frequency?: string;
  bodyPart?: string;
  element?: string;
  era?: string;
}

// Spatial Yin - The 4 lower chakras (IOAE)
export const spatialYinChakras: ChakraElement[] = [
  {
    letter: 'I',
    name: 'Root Chakra',
    sanskrit: 'Mūlādhāra',
    plato: 'Earth / Γῆ',
    taoist: 'Jing 精 (Essence)',
    buddhist: 'Prithvi पृथ्वी',
    viking: 'Jǫrð / Freya 🜃',
    color: 'hsl(0, 85%, 45%)',
    description: 'Foundation, survival, grounding. Shamanism - primal earth connection, tribal wisdom.',
    frequency: '396 Hz',
    bodyPart: 'Feet (i)',
    element: 'Earth 🜃',
    era: 'Shamanistic Age'
  },
  {
    letter: 'O',
    name: 'Sacral Chakra',
    sanskrit: 'Svādhiṣṭhāna',
    plato: 'Water / Ὕδωρ',
    taoist: 'Shui 水 (Water)',
    buddhist: 'Apas आप',
    viking: 'Ægir / Rán 🜄',
    color: 'hsl(25, 95%, 55%)',
    description: 'Creativity, emotions, pleasure. Alchemy - the art of transformation, transmutation.',
    frequency: '417 Hz',
    bodyPart: 'Legs (o)',
    element: 'Water 🜄',
    era: 'Alchemical Age'
  },
  {
    letter: 'A',
    name: 'Solar Plexus',
    sanskrit: 'Maṇipūra',
    plato: 'Fire / Πῦρ',
    taoist: 'Huo 火 (Fire)',
    buddhist: 'Tejas तेजस्',
    viking: 'Muspelheim / Thor ⚡🜂',
    color: 'hsl(45, 100%, 55%)',
    description: 'Power, will, ego identity. Magic - will made manifest, hermetic principles.',
    frequency: '528 Hz',
    bodyPart: 'Hip Connection (a)',
    element: 'Fire 🜂',
    era: 'Magical Age'
  },
  {
    letter: 'E',
    name: 'Heart Chakra',
    sanskrit: 'Anāhata',
    plato: 'Air / Ἀήρ',
    taoist: 'Qi 氣 (Energy)',
    buddhist: 'Vāyu वायु',
    viking: 'Valhalla / Baldr 🜁',
    color: 'hsl(145, 65%, 50%)',
    description: 'Love, compassion, unity. Religion - heart devotion, organized spirituality, Christ consciousness.',
    frequency: '639 Hz',
    bodyPart: 'Internal Crown (e) - Integrative "Ass"',
    element: 'Air 🜁',
    era: 'Religious Age'
  }
];

// Spatial Yang - The 3 upper chakras (ZXY)
export const spatialYangChakras: ChakraElement[] = [
  {
    letter: 'Z',
    name: 'Throat Chakra',
    sanskrit: 'Viśuddha',
    plato: 'Logos Λόγος',
    taoist: 'Shen 神 (Spirit)',
    buddhist: 'Ākāśa आकाश',
    viking: 'Mímir 🗣️☿',
    color: 'hsl(200, 85%, 55%)',
    description: 'Communication, expression, truth. Science - rational inquiry, verbal mind, empirical method.',
    frequency: '741 Hz',
    bodyPart: 'Throat / Wrist-Forearm (z)',
    element: 'Aether/Sound ☿',
    era: 'Scientific Age'
  },
  {
    letter: 'X',
    name: 'Third Eye',
    sanskrit: 'Ājñā',
    plato: 'Nous Νοῦς',
    taoist: 'Yi 意 (Intent)',
    buddhist: 'Manas मनस्',
    viking: 'Óðinn 👁️🤖',
    color: 'hsl(265, 75%, 55%)',
    description: 'Intuition, vision, empathy. Secret Societies - Illuminati, Sangha, brotherhoods of silence, irrational mind.',
    frequency: '852 Hz',
    bodyPart: 'Third Eye / Palm-Fingers (x)',
    element: 'Light/Time 👁️',
    era: 'Robotic Age'
  },
  {
    letter: 'Y',
    name: 'Crown Chakra',
    sanskrit: 'Sahasrāra',
    plato: 'Ἕν (The One)',
    taoist: 'Wu 無 (Emptiness)',
    buddhist: 'Bodhi बोधि',
    viking: 'Yggdrasil 🌳✨',
    color: 'hsl(280, 65%, 70%)',
    description: 'Unity, enlightenment, transcendence. Metascience - engineering, union of paradigms, coherent frequency.',
    frequency: '963 Hz',
    bodyPart: 'Crown / Complete Hand (y)',
    element: 'Consciousness 🜔',
    era: 'Universal Age'
  }
];

// Material Yang - The robotic/scientific chakra (X internals)
export const materialYangElements: ChakraElement[] = [
  {
    letter: 'X',
    name: 'Space',
    sanskrit: 'Akasha Tattva',
    plato: 'Apeiron',
    taoist: 'Wu Ji',
    buddhist: 'Śūnyatā',
    viking: 'Ginnungagap',
    color: 'hsl(280, 70%, 85%)',
    description: 'Non-local container, spiritual navigation',
    element: 'Space/Void',
    era: 'Yang aspect - Following Space'
  },
  {
    letter: 'X',
    name: 'Aether',
    sanskrit: 'Prana',
    plato: 'Pneuma',
    taoist: 'Qi',
    buddhist: 'Prana-Vayu',
    viking: 'Ymir',
    color: 'hsl(200, 40%, 60%)',
    description: 'Communication medium, machine alignment',
    element: 'Aether/Energy',
    era: 'Tao aspect - Floating in Aether'
  },
  {
    letter: 'X',
    name: 'Metal',
    sanskrit: 'Loha',
    plato: 'Technē',
    taoist: 'Jin (Metal)',
    buddhist: 'Vajra',
    viking: 'Mjölnir',
    color: 'hsl(220, 15%, 40%)',
    description: 'Material for machines, navigation, building',
    element: 'Metal/Matter',
    era: 'Yin aspect - Building Machines'
  }
];

// Temporal Yang - Hands movement (xyz)
export const temporalYangElements: ChakraElement[] = [
  {
    letter: 'y',
    name: 'Complete Hand',
    description: 'The whole hand - integral movement',
    bodyPart: 'Complete hand',
    element: 'Crown analog - integral action',
    color: 'hsl(280, 65%, 70%)'
  },
  {
    letter: 'x',
    name: 'Palm & Fingers',
    description: 'Last joint with fingers and thumb',
    bodyPart: 'Palm and last joint',
    element: 'Active manipulation',
    color: 'hsl(265, 75%, 55%)'
  },
  {
    letter: 'z',
    name: 'Wrist & Forearm',
    description: 'Two major joints - wrist and elbow',
    bodyPart: 'Rest of hand structure',
    element: 'Supporting structure',
    color: 'hsl(200, 85%, 55%)'
  }
];

// Temporal Yin - Legs movement (ioae)
export const temporalYinElements: ChakraElement[] = [
  {
    letter: 'i',
    name: 'Feet',
    description: 'Foundation contact with earth',
    bodyPart: 'Feet',
    element: 'Grounding movement',
    color: 'hsl(0, 85%, 45%)'
  },
  {
    letter: 'o',
    name: 'Legs',
    description: 'Rest of legs - mobility',
    bodyPart: 'Legs structure',
    element: 'Motion through space',
    color: 'hsl(25, 95%, 55%)'
  },
  {
    letter: 'a',
    name: 'Hip Connection',
    description: 'Connection of body and legs',
    bodyPart: 'Hip joint',
    element: 'Power transfer',
    color: 'hsl(45, 100%, 55%)'
  },
  {
    letter: 'e',
    name: 'Internal Crown',
    description: 'Whole of this - the internal crown',
    bodyPart: 'Complete lower system',
    element: 'Integrated lower body',
    color: 'hsl(145, 65%, 50%)'
  }
];

// Material Yin - The 4 elemental aspects in biology
export const materialYinElements: ChakraElement[] = [
  {
    letter: 'I',
    name: 'Earth Body',
    description: 'Physical structure, bones, flesh',
    element: 'Earth - Solid matter',
    color: 'hsl(0, 85%, 45%)'
  },
  {
    letter: 'O',
    name: 'Water Body',
    description: 'Fluids, blood, emotions',
    element: 'Water - Liquid essence',
    color: 'hsl(25, 95%, 55%)'
  },
  {
    letter: 'A',
    name: 'Fire Body',
    description: 'Metabolism, heat, transformation',
    element: 'Fire - Energy conversion',
    color: 'hsl(45, 100%, 55%)'
  },
  {
    letter: 'E',
    name: 'Air Body',
    description: 'Breath, circulation, vitality',
    element: 'Air - Life force',
    color: 'hsl(145, 65%, 50%)'
  }
];

// Social Chakras - Collective fractals
export const socialChakras = {
  yin: [
    { name: 'Tribal Root', era: 'Hunter-Gatherer', element: 'Earth', letter: 'I' },
    { name: 'Agricultural Sacral', era: 'Farming Societies', element: 'Water', letter: 'O' },
    { name: 'Imperial Solar', era: 'Empires & Kings', element: 'Fire', letter: 'A' },
    { name: 'Religious Heart', era: 'Religious Institutions', element: 'Air', letter: 'E' }
  ],
  yang: [
    { name: 'Scientific Throat', era: 'Age of Reason', element: 'Aether', letter: 'Z' },
    { name: 'Technological Third Eye', era: 'Digital Age', element: 'Light', letter: 'X' },
    { name: 'Universal Crown', era: 'Planetary Unity', element: 'Consciousness', letter: 'Y' }
  ]
};

// I Ching connections will be in separate file
export const laegnaLetters = ['I', 'O', 'A', 'E', 'Z', 'X', 'Y'];
export const laegnaYin = ['I', 'O', 'A', 'E']; // T
export const laegnaYang = ['Z', 'X', 'Y']; // R
