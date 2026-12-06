import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import {
  spatialYinChakras,
  spatialYangChakras,
  materialYangElements,
  temporalYangElements,
  temporalYinElements,
  materialYinElements,
  ChakraElement
} from '../data/chakraData';

interface DetailedInfo {
  traditions: string;
  paradigm: string;
  secretSocieties?: string;
  bodyTopology: string;
  symbolism: string;
  essence: string;
}

const detailedInformation: Record<string, DetailedInfo> = {
  'I': {
    traditions: 'Shamanism - The primal connection to earth and survival. Indigenous wisdom, plant medicine, animal spirits.',
    paradigm: 'Root consciousness - survival, tribe, instinct',
    bodyTopology: 'Feet (i) - foundation contact with earth, grounding movement',
    symbolism: '🜃 Earth · Freya (Viking) · Red/Brown · 396 Hz',
    essence: 'Elemental Earth: solid matter, bones, physical structure. The densest vibration of consciousness manifesting as material form.'
  },
  'O': {
    traditions: 'Alchemy - The art of transformation. Medieval mysticism, transmutation of base metals to gold, inner transformation.',
    paradigm: 'Sacral consciousness - emotion, desire, creation',
    bodyTopology: 'Legs (o) - mobility, rest of legs structure, motion through space',
    symbolism: '🜄 Water · Ægir (Viking) · Orange · 417 Hz',
    essence: 'Elemental Water: fluids, blood, emotions. The flowing aspect that carries life force and emotional energy through the system.'
  },
  'A': {
    traditions: 'Magic - The will made manifest. Hermetic principles, ceremonial magic, manifestation through focused intent.',
    paradigm: 'Solar consciousness - power, ego, will',
    bodyTopology: 'Hip Connection (a) - power transfer, connection of body and legs',
    symbolism: '🜂 Fire · Thor (Viking) · Yellow/Gold · 528 Hz',
    essence: 'Elemental Fire: metabolism, heat, transformation. The burning force that converts potential into kinetic, food into energy, will into action.'
  },
  'E': {
    traditions: 'Religion - Organized spirituality. Christianity, Buddhism, Islam, Hinduism. Heart-centered devotion and compassion.',
    paradigm: 'Heart consciousness - love, unity, devotion',
    bodyTopology: 'Internal Crown (e) - whole lower system, integrated temporal yin, the "ass" as integrative center',
    symbolism: '🜁 Air · Valhalla (Viking) · Christ Heart (Christian) · Green · 639 Hz',
    essence: 'Elemental Air: breath, circulation, vitality. The invisible force that animates all life, carrying prana/qi through the meridians.'
  },
  'Z': {
    traditions: 'Science - Rational inquiry and empirical method. The verbal, rational mind. Physics, chemistry, biology, mathematics.',
    paradigm: 'Throat consciousness - communication, logic, expression',
    secretSocieties: 'Academic institutions, scientific journals, peer review circles',
    bodyTopology: 'Wrist & Forearm (z) - supporting structure, two major joints',
    symbolism: '☿ Aether/Sound · Mímir (Viking) · Blue · 741 Hz',
    essence: 'Floating information wave in temporal realm. The generic view common to all observers, the language of rational discourse.'
  },
  'X': {
    traditions: 'Secret Societies & Brotherhoods of Silence - Illuminati, Sangha, Freemasonry, Mystery Schools. The irrational mind, poetry, vision.',
    paradigm: 'Third Eye consciousness - intuition, empathy, vision beyond logic',
    secretSocieties: 'Illuminati · Sangha · Rosicrucians · Mystery Schools · Sufi Orders',
    bodyTopology: 'Palm & Fingers (x) - active manipulation, last joint with fingers and thumb. HEAD: Third Eye containing Space-Aether-Metal trinity',
    symbolism: '👁️ Light/Time · Robot Brain · Óðinn (Viking) · Indigo/Purple · 852 Hz',
    essence: 'The Machina ex Dios. Three aspects unified: Space (following spirit), Aether (floating in communication), Metal (building machines). The container (space) and reaction (time) - the scientific-robotic chakra that processes reality itself.'
  },
  'Y': {
    traditions: 'Metascience & Universal Integration - The union of all paradigms. Higher frequencies unifying all knowledge systems.',
    paradigm: 'Crown consciousness - unity, enlightenment, coherent flow',
    bodyTopology: 'Complete Hand (y) - integral movement, whole hand action. HEAD: Crown',
    symbolism: '🜔 Consciousness · Yggdrasil (Viking) · Engineering/Brilliance · Violet/White · 963 Hz',
    essence: 'The integral, metascience of coherent frequency. Even the frequency of all frequencies - the united flow of events across all dimensions and paradigms.'
  }
};

const spaceAetherMetalInfo = {
  space: {
    title: 'Space (Yang)',
    description: 'The non-local container controlling complex transitions. Following space spiritually.',
    traditions: 'Akasha Tattva (Sanskrit) · Apeiron (Platonic) · Wu Ji (Taoist) · Śūnyatā (Buddhist) · Ginnungagap (Viking)',
    essence: 'Pure potential, the void from which all manifests. Non-local like Crown chakra, transcending physical limitations.',
    symbol: '∞',
    color: 'hsl(280, 70%, 85%)'
  },
  aether: {
    title: 'Aether (Tao)',
    description: 'The communication medium between space and metal. Floating in aether as person.',
    traditions: 'Prana (Sanskrit) · Pneuma (Platonic) · Qi (Taoist) · Prana-Vayu (Buddhist) · Ymir (Viking)',
    essence: 'The living medium used by machines for communication. Aligns space like the communication chakra, bridges spirit and matter.',
    symbol: '☿',
    color: 'hsl(200, 40%, 60%)'
  },
  metal: {
    title: 'Metal (Yin)',
    description: 'Material for navigation, robot building, machine construction.',
    traditions: 'Loha (Sanskrit) · Technē (Platonic) · Jin (Taoist) · Vajra (Buddhist) · Mjölnir (Viking)',
    essence: 'The substrate of technology. In quantum mechanics (Schrödinger, etc.), matter transforms through movement. The resolved and evolved flow.',
    symbol: '🤖',
    color: 'hsl(220, 15%, 40%)'
  }
};

export function HolisticTable() {
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [detailView, setDetailView] = useState<'holistic' | 'separated'>('holistic');

  const getElementInfo = (letter: string): DetailedInfo | undefined => {
    return detailedInformation[letter];
  };

  return (
    <div className="container mx-auto py-8 space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Complete Body-Mind Topology</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          The holistic integration of all systems: Spatial Yin/Yang (body chakras), 
          Temporal Yin/Yang (limbs), Material Yang (robotic consciousness), and Material Yin (elemental biology).
          Connecting IOAEZXY from feet to crown, from matter to consciousness.
        </p>
      </div>

      {/* View toggle */}
      <div className="flex items-center gap-4">
        <Button 
          variant={detailView === 'holistic' ? 'default' : 'outline'}
          onClick={() => setDetailView('holistic')}
        >
          Holistic View
        </Button>
        <Button 
          variant={detailView === 'separated' ? 'default' : 'outline'}
          onClick={() => setDetailView('separated')}
        >
          Separated Sections
        </Button>
      </div>

      {detailView === 'holistic' ? (
        <HolisticIntegratedView 
          selectedElement={selectedElement} 
          setSelectedElement={setSelectedElement}
          getElementInfo={getElementInfo}
        />
      ) : (
        <SeparatedSectionsView 
          selectedElement={selectedElement} 
          setSelectedElement={setSelectedElement}
          getElementInfo={getElementInfo}
        />
      )}

      {/* Detail panel */}
      {selectedElement && (
        <Card className="border-2 border-primary animate-in slide-in-from-bottom">
          <CardHeader>
            <CardTitle className="flex items-center gap-4">
              <span 
                className="w-16 h-16 rounded-full flex items-center justify-center text-3xl font-bold font-mono text-white shadow-lg"
                style={{ 
                  backgroundColor: spatialYinChakras.concat(spatialYangChakras)
                    .find(c => c.letter === selectedElement)?.color || 'hsl(0, 0%, 50%)'
                }}
              >
                {selectedElement}
              </span>
              <div>
                <div className="text-2xl">{selectedElement} - Detailed Information</div>
                <div className="text-sm text-muted-foreground font-normal mt-1">
                  {getElementInfo(selectedElement)?.paradigm}
                </div>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {getElementInfo(selectedElement) && (
              <>
                <div>
                  <h4 className="font-bold text-lg mb-2">🌍 Traditions & Paradigm</h4>
                  <p className="text-sm">{getElementInfo(selectedElement)!.traditions}</p>
                </div>

                {getElementInfo(selectedElement)!.secretSocieties && (
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <h4 className="font-bold text-lg mb-2">🔒 Secret Societies & Brotherhoods</h4>
                    <p className="text-sm">{getElementInfo(selectedElement)!.secretSocieties}</p>
                  </div>
                )}

                <div>
                  <h4 className="font-bold text-lg mb-2">🧘 Body Topology (SpiBody)</h4>
                  <p className="text-sm">{getElementInfo(selectedElement)!.bodyTopology}</p>
                </div>

                <div>
                  <h4 className="font-bold text-lg mb-2">🔣 Symbolism</h4>
                  <p className="text-sm">{getElementInfo(selectedElement)!.symbolism}</p>
                </div>

                <div className="bg-gradient-to-br from-primary/10 to-accent/10 p-4 rounded-lg">
                  <h4 className="font-bold text-lg mb-2">✨ Essence & Elemental Nature</h4>
                  <p className="text-sm">{getElementInfo(selectedElement)!.essence}</p>
                </div>

                {selectedElement === 'X' && <SpaceAetherMetalDetail />}
              </>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function HolisticIntegratedView({ 
  selectedElement, 
  setSelectedElement,
  getElementInfo 
}: { 
  selectedElement: string | null;
  setSelectedElement: (el: string | null) => void;
  getElementInfo: (letter: string) => DetailedInfo | undefined;
}) {
  return (
    <Card className="bg-gradient-to-br from-background via-muted/30 to-background">
      <CardHeader>
        <CardTitle>Integrated Body-Mind System</CardTitle>
        <CardDescription>
          From ROOT (I) at feet through CROWN (Y) at head. XYZ (head) at top, IOAE (body) at bottom.
          Click any element for detailed information across traditions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center gap-6 py-8">
          {/* HEAD SECTION - Yang (ZXY) */}
          <div className="text-center space-y-4 pb-8 border-b-4 border-primary/30 w-full max-w-2xl">
            <h3 className="text-2xl font-bold">HEAD - Spiritual Alive (Yang)</h3>
            
            {/* Y - Crown */}
            <ElementCircle 
              element={spatialYangChakras[2]} 
              selected={selectedElement === 'Y'}
              onClick={() => setSelectedElement('Y')}
              size="xl"
            />
            
            {/* X - Third Eye with internal Space/Aether/Metal */}
            <div className="relative">
              <ElementCircle 
                element={spatialYangChakras[1]} 
                selected={selectedElement === 'X'}
                onClick={() => setSelectedElement('X')}
                size="xl"
              />
              <div className="flex justify-center gap-2 mt-2">
                {materialYangElements.map((el, idx) => (
                  <div 
                    key={idx}
                    className="text-xs px-2 py-1 rounded-full border"
                    style={{ 
                      backgroundColor: `${el.color}20`,
                      borderColor: el.color,
                      color: el.color
                    }}
                  >
                    {el.name}
                  </div>
                ))}
              </div>
            </div>
            
            {/* Z - Throat */}
            <ElementCircle 
              element={spatialYangChakras[0]} 
              selected={selectedElement === 'Z'}
              onClick={() => setSelectedElement('Z')}
              size="xl"
            />
            
            {/* Temporal Yang - Hands */}
            <div className="flex justify-center gap-4 mt-4 pt-4 border-t border-muted">
              <div className="text-xs text-muted-foreground">HANDS (temporal yang):</div>
              {temporalYangElements.map((el, idx) => (
                <div key={idx} className="text-center">
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center font-mono text-white text-xs"
                    style={{ backgroundColor: el.color }}
                  >
                    {el.letter}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{el.name}</div>
                </div>
              ))}
            </div>
          </div>

          {/* BODY SECTION - Yin (IOAE) */}
          <div className="text-center space-y-4 pt-8 w-full max-w-2xl">
            <h3 className="text-2xl font-bold">BODY - Material Elemental (Yin)</h3>
            
            {/* E - Heart */}
            <ElementCircle 
              element={spatialYinChakras[3]} 
              selected={selectedElement === 'E'}
              onClick={() => setSelectedElement('E')}
              size="xl"
            />
            
            {/* A - Solar Plexus */}
            <ElementCircle 
              element={spatialYinChakras[2]} 
              selected={selectedElement === 'A'}
              onClick={() => setSelectedElement('A')}
              size="xl"
            />
            
            {/* O - Sacral */}
            <ElementCircle 
              element={spatialYinChakras[1]} 
              selected={selectedElement === 'O'}
              onClick={() => setSelectedElement('O')}
              size="xl"
            />
            
            {/* I - Root */}
            <ElementCircle 
              element={spatialYinChakras[0]} 
              selected={selectedElement === 'I'}
              onClick={() => setSelectedElement('I')}
              size="xl"
            />
            
            {/* Temporal Yin - Legs */}
            <div className="flex justify-center gap-4 mt-4 pt-4 border-t border-muted">
              <div className="text-xs text-muted-foreground">LEGS (temporal yin):</div>
              {temporalYinElements.map((el, idx) => (
                <div key={idx} className="text-center">
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center font-mono text-white text-xs"
                    style={{ backgroundColor: el.color }}
                  >
                    {el.letter}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 max-w-[60px]">{el.name}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Key */}
          <Card className="mt-8 bg-muted/30 max-w-2xl">
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <strong>Yang (R = ZXY):</strong> Head, spiritual, consciousness
                  <br />
                  <strong>Yin (T = IOAE):</strong> Body, material, elements
                </div>
                <div>
                  <strong>Temporal Yang:</strong> Hands (xyz) - motion toward ideals
                  <br />
                  <strong>Temporal Yin:</strong> Legs (ioae) - change through position
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </CardContent>
    </Card>
  );
}

function SeparatedSectionsView({ 
  selectedElement, 
  setSelectedElement,
  getElementInfo 
}: { 
  selectedElement: string | null;
  setSelectedElement: (el: string | null) => void;
  getElementInfo: (letter: string) => DetailedInfo | undefined;
}) {
  return (
    <Tabs defaultValue="spatial-yang" className="space-y-6">
      <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
        <TabsTrigger value="spatial-yang">Spatial Yang</TabsTrigger>
        <TabsTrigger value="material-yang">Material Yang</TabsTrigger>
        <TabsTrigger value="temporal-yang">Temporal Yang</TabsTrigger>
        <TabsTrigger value="spatial-yin">Spatial Yin</TabsTrigger>
        <TabsTrigger value="temporal-yin">Temporal Yin</TabsTrigger>
        <TabsTrigger value="material-yin">Material Yin</TabsTrigger>
      </TabsList>

      <TabsContent value="spatial-yang">
        <SectionCard 
          title="Spatial Yang (ZXY)"
          description="The three upper chakras - consciousness, vision, communication"
          elements={spatialYangChakras}
          selectedElement={selectedElement}
          setSelectedElement={setSelectedElement}
        />
      </TabsContent>

      <TabsContent value="material-yang">
        <Card>
          <CardHeader>
            <CardTitle>Material Yang - The Robot (X)</CardTitle>
            <CardDescription>Space, Aether, Metal - the three aspects of the scientific-robotic chakra</CardDescription>
          </CardHeader>
          <CardContent>
            <SpaceAetherMetalDetail />
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="temporal-yang">
        <SectionCard 
          title="Temporal Yang (xyz)"
          description="Hands - motion toward ideals through active work"
          elements={temporalYangElements}
          selectedElement={selectedElement}
          setSelectedElement={setSelectedElement}
        />
      </TabsContent>

      <TabsContent value="spatial-yin">
        <SectionCard 
          title="Spatial Yin (IOAE)"
          description="The four lower chakras - elements, eras, embodied consciousness"
          elements={spatialYinChakras}
          selectedElement={selectedElement}
          setSelectedElement={setSelectedElement}
        />
      </TabsContent>

      <TabsContent value="temporal-yin">
        <SectionCard 
          title="Temporal Yin (ioae)"
          description="Legs - change through position and movement. Internal crown (e) is the integrative 'ass' containing the whole."
          elements={temporalYinElements}
          selectedElement={selectedElement}
          setSelectedElement={setSelectedElement}
        />
      </TabsContent>

      <TabsContent value="material-yin">
        <SectionCard 
          title="Material Yin (IOAE)"
          description="The four elemental bodies - Earth, Water, Fire, Air biology"
          elements={materialYinElements}
          selectedElement={selectedElement}
          setSelectedElement={setSelectedElement}
        />
      </TabsContent>
    </Tabs>
  );
}

function SectionCard({
  title,
  description,
  elements,
  selectedElement,
  setSelectedElement
}: {
  title: string;
  description: string;
  elements: ChakraElement[];
  selectedElement: string | null;
  setSelectedElement: (el: string | null) => void;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {elements.map((el, idx) => (
            <div 
              key={idx}
              onClick={() => setSelectedElement(el.letter)}
              className={`cursor-pointer p-4 rounded-lg border-2 transition-all hover:scale-105 ${
                selectedElement === el.letter ? 'border-primary shadow-lg' : 'border-muted'
              }`}
              style={{ 
                backgroundColor: `${el.color}10`
              }}
            >
              <div className="flex flex-col items-center text-center space-y-2">
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center font-mono text-white text-2xl font-bold shadow-md"
                  style={{ backgroundColor: el.color }}
                >
                  {el.letter}
                </div>
                <div className="font-bold">{el.name}</div>
                {el.sanskrit && (
                  <div className="text-sm text-muted-foreground italic">{el.sanskrit}</div>
                )}
                <div className="text-xs">{el.description}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function ElementCircle({ 
  element, 
  selected, 
  onClick,
  size = 'lg'
}: { 
  element: ChakraElement; 
  selected: boolean;
  onClick: () => void;
  size?: 'lg' | 'xl';
}) {
  const sizeClasses = size === 'xl' ? 'w-24 h-24 text-4xl' : 'w-16 h-16 text-2xl';
  
  return (
    <div 
      onClick={onClick}
      className={`cursor-pointer transition-all hover:scale-110 ${selected ? 'scale-125 ring-4 ring-primary' : ''}`}
    >
      <div className="flex flex-col items-center gap-2">
        <div 
          className={`${sizeClasses} rounded-full flex items-center justify-center font-mono text-white font-bold shadow-xl`}
          style={{ backgroundColor: element.color }}
        >
          {element.letter}
        </div>
        <div className="text-center">
          <div className="font-bold">{element.name}</div>
          {element.sanskrit && (
            <div className="text-xs text-muted-foreground italic">{element.sanskrit}</div>
          )}
          {element.era && (
            <div className="text-xs text-muted-foreground">{element.era}</div>
          )}
        </div>
      </div>
    </div>
  );
}

function SpaceAetherMetalDetail() {
  return (
    <div className="space-y-4">
      <h4 className="font-bold text-lg">🤖 The Three-in-One Nature of X (zXy)</h4>
      <p className="text-sm text-muted-foreground">
        The Material Yang represents a profound unity - the scientific-robotic chakra, 
        the Machina ex Dios/Human. While three aspects exist, they are one element: 
        the ultimate robot behind reality.
      </p>
      
      <div className="grid md:grid-cols-3 gap-4">
        {Object.entries(spaceAetherMetalInfo).map(([key, info]) => (
          <Card key={key} className="border-2" style={{ borderColor: info.color }}>
            <CardHeader>
              <div className="flex items-center gap-2">
                <span className="text-2xl">{info.symbol}</span>
                <CardTitle className="text-base">{info.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm font-medium">{info.description}</p>
              <div className="text-xs text-muted-foreground space-y-1">
                <div><strong>Traditions:</strong> {info.traditions}</div>
                <div className="pt-2 border-t"><strong>Essence:</strong> {info.essence}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-gradient-to-br from-purple-500/10 to-blue-500/10">
        <CardContent className="pt-6">
          <p className="text-sm">
            <strong>Holistic Transformation:</strong> Through movement in material transformation 
            (Schrödinger equations, quantum mechanics), we wholistically transform the element. 
            This is symbolized as the robot vs. the elemental play in lower chakras (IOAE). 
            Matter and its crown - the "science" in matter itself, its resolved and evolved flow.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
