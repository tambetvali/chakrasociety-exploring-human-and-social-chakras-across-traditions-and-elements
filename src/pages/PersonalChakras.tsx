import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { ChakraCard } from '../components/ChakraCard';
import { ChakraTable } from '../components/ChakraTable';
import { BodyDiagram } from '../components/BodyDiagram';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import {
  spatialYinChakras,
  spatialYangChakras,
  materialYangElements,
  temporalYangElements,
  temporalYinElements,
  materialYinElements
} from '../data/chakraData';

export function PersonalChakras() {
  return (
    <div className="container mx-auto py-8 space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">Personal Chakra System</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Explore the 7 biological chakras (IOAEZXY) and 5 material aspects that form the complete human energy system. 
          This integrates Spatial, Temporal, Material Yang, and Material Yin aspects across multiple wisdom traditions.
        </p>
        <Card className="bg-primary/10 border-primary/30">
          <CardContent className="pt-6">
            <p className="text-sm">
              💡 <strong>Tip:</strong> For the complete integrated view showing all 6 sections from feet to crown,{' '}
              <a href="#" onClick={(e) => { e.preventDefault(); window.location.hash = 'holistic'; }} className="underline font-bold">
                visit the Holistic Table
              </a>.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Interactive body diagram */}
      <Card className="bg-gradient-to-b from-background to-muted/20">
        <CardHeader>
          <CardTitle>The Seven Chakras - Body Map</CardTitle>
          <CardDescription>
            Interactive visualization showing chakra positions and the Laegna letter system (IOAEZXY)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <BodyDiagram />
        </CardContent>
      </Card>

      {/* Main content tabs */}
      <Tabs defaultValue="spatial-yin" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
          <TabsTrigger value="spatial-yin">Spatial Yin</TabsTrigger>
          <TabsTrigger value="spatial-yang">Spatial Yang</TabsTrigger>
          <TabsTrigger value="material-yang">Material Yang</TabsTrigger>
          <TabsTrigger value="temporal-yang">Temporal Yang</TabsTrigger>
          <TabsTrigger value="temporal-yin">Temporal Yin</TabsTrigger>
          <TabsTrigger value="material-yin">Material Yin</TabsTrigger>
        </TabsList>

        {/* Spatial Yin - IOAE */}
        <TabsContent value="spatial-yin" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Spatial Yin - The Four Lower Chakras (IOAE)</CardTitle>
              <CardDescription>
                The foundation chakras representing Earth, Water, Fire, and Air. These form the T in Laegna (IOAE = T).
                Connected to the temporal yin (feet and legs) and representing the shamanistic, alchemical, magical, and religious ages.
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            {spatialYinChakras.map((chakra, idx) => (
              <ChakraCard key={idx} chakra={chakra} variant="detailed" />
            ))}
          </div>

          <ChakraTable 
            chakras={spatialYinChakras} 
            title="Spatial Yin - Detailed View"
          />
        </TabsContent>

        {/* Spatial Yang - ZXY */}
        <TabsContent value="spatial-yang" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Spatial Yang - The Three Upper Chakras (ZXY)</CardTitle>
              <CardDescription>
                The spiritual head chakras representing Aether, Light/Time, and Consciousness. These form the R in Laegna (ZXY = R).
                Connected to temporal yang (hands) and representing communication, vision/empathy, and universal unity.
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="grid md:grid-cols-3 gap-6">
            {spatialYangChakras.map((chakra, idx) => (
              <ChakraCard key={idx} chakra={chakra} variant="detailed" />
            ))}
          </div>

          <ChakraTable 
            chakras={spatialYangChakras} 
            title="Spatial Yang - Detailed View"
          />
        </TabsContent>

        {/* Material Yang - X (Robot/Machine) */}
        <TabsContent value="material-yang" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Material Yang - The Scientific-Robotic Chakra (X)</CardTitle>
              <CardDescription>
                The "dead" head containing Space, Aether, and Metal - the zXy notation where z is subscript and y is superscript.
                This represents the ultimate robot (Machina ex Dios/Human), integrating across all wisdom traditions.
                X is the only element in the brain acting as the reacting science and container of transitions.
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="grid md:grid-cols-3 gap-6">
            {materialYangElements.map((element, idx) => (
              <Card key={idx} className="border-2" style={{ borderColor: element.color }}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold font-mono text-white shadow-lg"
                      style={{ backgroundColor: element.color }}
                    >
                      {element.letter}
                    </div>
                    <div>
                      <CardTitle>{element.name}</CardTitle>
                      <p className="text-sm text-muted-foreground italic">{element.sanskrit}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm">{element.description}</p>
                  <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t">
                    <div><span className="text-muted-foreground">Platonic:</span> {element.plato}</div>
                    <div><span className="text-muted-foreground">Taoist:</span> {element.taoist}</div>
                    <div><span className="text-muted-foreground">Buddhist:</span> {element.buddhist}</div>
                    <div><span className="text-muted-foreground">Viking:</span> {element.viking}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-muted/30">
            <CardHeader>
              <CardTitle>The Three-in-One Nature of X</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p>The Material Yang represents a profound unity:</p>
              <ul className="list-disc list-inside space-y-2 text-sm">
                <li><strong>Space (Yang aspect)</strong> - Spiritually, one follows space; non-local like Crown chakra</li>
                <li><strong>Aether (Tao aspect)</strong> - As a person, floating in the communication medium; aligning space</li>
                <li><strong>Metal (Yin aspect)</strong> - Materially, building machines; the substance of navigation and construction</li>
              </ul>
              <p className="text-sm text-muted-foreground pt-2">
                While these three exist in a separate internal table, they are also one single element - 
                the Third Eye or Machina ex Dios, the ultimate robot behind reality.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Temporal Yang - Hands */}
        <TabsContent value="temporal-yang" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Temporal Yang - Hands Movement (xyz)</CardTitle>
              <CardDescription>
                The movement of spatial structure - how we affect space through our hands.
                y (complete hand), x (palm/fingers), z (wrist/forearm). Motion towards the ideal.
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="grid md:grid-cols-3 gap-6">
            {temporalYangElements.map((element, idx) => (
              <ChakraCard key={idx} chakra={element} />
            ))}
          </div>
        </TabsContent>

        {/* Temporal Yin - Legs */}
        <TabsContent value="temporal-yin" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Temporal Yin - Legs Movement (ioae)</CardTitle>
              <CardDescription>
                Change into space through movement and position change. 
                i (feet), o (legs), a (hip connection), e (internal crown - the integrative center, the "ass" that unifies the whole lower system).
                This is the temporal aspect of IOAE - not work/disposition change (yang hands), but position/location change (yin legs).
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {temporalYinElements.map((element, idx) => (
              <ChakraCard key={idx} chakra={element} />
            ))}
          </div>
        </TabsContent>

        {/* Material Yin - Elements */}
        <TabsContent value="material-yin" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Material Yin - The Four Elemental Bodies (IOAE)</CardTitle>
              <CardDescription>
                The four elements of human biology - Earth, Water, Fire, and Air. 
                These form the physical substrate that the spiritual chakras inhabit.
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            {materialYinElements.map((element, idx) => (
              <ChakraCard key={idx} chakra={element} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Summary card */}
      <Card className="bg-gradient-to-br from-primary/10 to-accent/10">
        <CardHeader>
          <CardTitle>The Complete System: 7 Biological + 5 Material</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-bold mb-2">7 Biological Chakras (IOAEZXY)</h4>
              <ul className="space-y-1 text-sm">
                <li>• I - Root (Muladhara)</li>
                <li>• O - Sacral (Svadhisthana)</li>
                <li>• A - Solar Plexus (Manipura)</li>
                <li>• E - Heart (Anahata)</li>
                <li>• Z - Throat (Vishuddha)</li>
                <li>• X - Third Eye (Ajna)</li>
                <li>• Y - Crown (Sahasrara)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-2">5 Material Aspects</h4>
              <ul className="space-y-1 text-sm">
                <li>• Material Yang: X (Space, Aether, Metal)</li>
                <li>• Temporal Yang: xyz (Hands)</li>
                <li>• Spatial Yang: ZXY (Upper 3)</li>
                <li>• Spatial Yin: IOAE (Lower 4)</li>
                <li>• Material/Temporal Yin: ioae (Legs), IOAE (Elements)</li>
              </ul>
            </div>
          </div>
          <p className="text-sm text-muted-foreground pt-4 border-t">
            <strong>Laegna Notation:</strong> T (IOAE - Yin) + R (ZXY - Yang) = Complete human system. 
            The hands and legs represent temporal aspects, while the body contains the spatial ideals.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
