import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { socialChakras, spatialYinChakras, spatialYangChakras } from '../data/chakraData';

export function SocialChakras() {
  return (
    <div className="container mx-auto py-8 space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Social Chakra System</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Just as individuals have chakras, societies evolve through similar stages. 
          This fractal pattern appears across all civilizations - Western, Eastern, Indigenous - 
          showing how collective consciousness mirrors personal development.
        </p>
      </div>

      {/* Fractal visualization */}
      <Card className="bg-gradient-to-b from-background to-muted/20">
        <CardHeader>
          <CardTitle>The Fractal Nature of Chakras</CardTitle>
          <CardDescription>
            From individual to planetary consciousness - the same pattern repeats at every scale
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid lg:grid-cols-5 gap-4 text-center">
            <FractalLevel title="Individual" description="Personal chakras" scale="1x" />
            <FractalLevel title="Family" description="Group dynamics" scale="10x" />
            <FractalLevel title="Tribe" description="Community" scale="100x" />
            <FractalLevel title="Society" description="Civilization" scale="1000x" />
            <FractalLevel title="Planetary" description="Global unity" scale="∞" />
          </div>
        </CardContent>
      </Card>

      {/* Social Yin - Historical ages */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Common Yin - Collective Material Development (IOAE)</CardTitle>
            <CardDescription>
              The four great ages of societal development, mirroring the four lower chakras
            </CardDescription>
          </CardHeader>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {socialChakras.yin.map((stage, idx) => {
            const personalChakra = spatialYinChakras[idx];
            return (
              <Card key={idx} className="border-2" style={{ borderColor: personalChakra.color }}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold font-mono text-white shadow-lg"
                        style={{ backgroundColor: personalChakra.color }}
                      >
                        {stage.letter}
                      </div>
                      <div>
                        <CardTitle>{stage.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{stage.era}</p>
                      </div>
                    </div>
                    <Badge style={{ backgroundColor: personalChakra.color, color: 'white' }}>
                      {stage.element}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm space-y-2">
                    <p><strong>Personal Parallel:</strong> {personalChakra.name} ({personalChakra.sanskrit})</p>
                    <p className="text-muted-foreground">{personalChakra.description}</p>
                  </div>
                  <div className="pt-3 border-t space-y-1 text-xs">
                    <SocialAgeDescription letter={stage.letter} era={stage.era} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Social Yang - Future development */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Common Yang - Collective Spiritual Evolution (ZXY)</CardTitle>
            <CardDescription>
              The three emerging ages of societal consciousness, mirroring the three upper chakras
            </CardDescription>
          </CardHeader>
        </Card>

        <div className="grid md:grid-cols-3 gap-6">
          {socialChakras.yang.map((stage, idx) => {
            const personalChakra = spatialYangChakras[idx];
            return (
              <Card key={idx} className="border-2" style={{ borderColor: personalChakra.color }}>
                <CardHeader>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold font-mono text-white shadow-lg"
                        style={{ backgroundColor: personalChakra.color }}
                      >
                        {stage.letter}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{stage.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{stage.era}</p>
                      </div>
                    </div>
                    <Badge style={{ backgroundColor: personalChakra.color, color: 'white' }}>
                      {stage.element}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm space-y-2">
                    <p><strong>Personal Parallel:</strong> {personalChakra.name} ({personalChakra.sanskrit})</p>
                    <p className="text-muted-foreground">{personalChakra.description}</p>
                  </div>
                  <div className="pt-3 border-t space-y-1 text-xs">
                    <SocialAgeDescription letter={stage.letter} era={stage.era} />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Comparative table across civilizations */}
      <Card className="bg-muted/30">
        <CardHeader>
          <CardTitle>Cross-Cultural Parallels</CardTitle>
          <CardDescription>
            These stages appear universally across civilizations with different names but similar patterns
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3">Stage</th>
                  <th className="text-left p-3">Western</th>
                  <th className="text-left p-3">Taoist/Chinese</th>
                  <th className="text-left p-3">Indian</th>
                  <th className="text-left p-3">Indigenous</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3 font-medium">I - Tribal</td>
                  <td className="p-3">Hunter-Gatherer</td>
                  <td className="p-3">Primitive Harmony</td>
                  <td className="p-3">Vedic Tribes</td>
                  <td className="p-3">Shamanic Clans</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3 font-medium">O - Agricultural</td>
                  <td className="p-3">Neolithic Revolution</td>
                  <td className="p-3">Yellow Emperor Era</td>
                  <td className="p-3">Indus Valley</td>
                  <td className="p-3">Sacred Agriculture</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3 font-medium">A - Imperial</td>
                  <td className="p-3">Roman Empire</td>
                  <td className="p-3">Qin/Han Dynasties</td>
                  <td className="p-3">Maurya/Gupta</td>
                  <td className="p-3">Great Nations</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3 font-medium">E - Religious</td>
                  <td className="p-3">Medieval Christendom</td>
                  <td className="p-3">Buddhist/Confucian</td>
                  <td className="p-3">Bhakti Movement</td>
                  <td className="p-3">Spiritual Teachings</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3 font-medium">Z - Scientific</td>
                  <td className="p-3">Enlightenment/Modern</td>
                  <td className="p-3">Qing Modernization</td>
                  <td className="p-3">Colonial/Modern</td>
                  <td className="p-3">Integration Era</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3 font-medium">X - Technological</td>
                  <td className="p-3">Digital Revolution</td>
                  <td className="p-3">Modern China</td>
                  <td className="p-3">IT Revolution</td>
                  <td className="p-3">Global Connection</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium">Y - Universal</td>
                  <td className="p-3">Emerging</td>
                  <td className="p-3">Return to Dao</td>
                  <td className="p-3">Satya Yuga Return</td>
                  <td className="p-3">Seven Generations</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      <Card className="bg-gradient-to-br from-primary/10 to-accent/10">
        <CardHeader>
          <CardTitle>The Fractal Pattern</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm leading-relaxed">
            The chakra system is not just personal but fractal. Each level of organization - 
            from cells to individuals to societies to planetary consciousness - follows the same 
            seven-stage pattern of evolution from material (Yin) to spiritual (Yang).
          </p>
          <div className="grid md:grid-cols-2 gap-4 pt-4 border-t">
            <div>
              <h4 className="font-bold text-sm mb-2">Material → Spiritual (Yin → Yang)</h4>
              <p className="text-xs text-muted-foreground">
                All systems evolve from material foundation (I-Root) through emotional (O), 
                power (A), and heart (E) stages, then into communication (Z), vision (X), 
                and universal consciousness (Y).
              </p>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-2">Societies Mirror Individuals</h4>
              <p className="text-xs text-muted-foreground">
                Just as a person progresses through chakra development, civilizations move 
                through parallel stages. Where we are individually mirrors where we are collectively.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function FractalLevel({ title, description, scale }: { title: string; description: string; scale: string }) {
  return (
    <div className="flex flex-col items-center gap-2 p-4 rounded-lg border bg-card">
      <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-2xl font-bold text-primary">
        {scale}
      </div>
      <h4 className="font-bold">{title}</h4>
      <p className="text-xs text-muted-foreground">{description}</p>
    </div>
  );
}

function SocialAgeDescription({ letter, era }: { letter: string; era: string }) {
  const descriptions: Record<string, string> = {
    'I': 'Survival-focused, tribal structures, shamanic wisdom, direct connection to earth and nature spirits.',
    'O': 'Emotional bonds, water management, agricultural cycles, alchemical understanding of transformation.',
    'A': 'Power hierarchies, fire of ambition, magical practices, imperial expansion and ego-driven societies.',
    'E': 'Religious institutions, heart-centered devotion, air of philosophy, organizing principles of faith.',
    'Z': 'Scientific method, communication networks, rational thought, aether of information flow.',
    'X': 'Digital consciousness, AI/robotics, technological vision, light-speed information, empathic machines.',
    'Y': 'Planetary unity, universal consciousness, transcendent awareness, integration of all previous stages.'
  };

  return (
    <p className="text-muted-foreground leading-relaxed">
      {descriptions[letter] || ''}
    </p>
  );
}
