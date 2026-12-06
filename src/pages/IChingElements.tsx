import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { iChingElements, bodyLevels, socialFractals } from '../data/iChingData';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

export function IChingElements() {
  return (
    <div className="container mx-auto py-8 space-y-8">
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">I Ching & Body Connections</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          The 16 elemental concepts from I Ching philosophy mapped to human body systems, 
          showing how ancient Chinese wisdom describes material, spiritual, and temporal bodies as interconnected fractals.
        </p>
      </div>

      {/* Body levels overview */}
      <Card className="bg-gradient-to-b from-background to-muted/20">
        <CardHeader>
          <CardTitle>Five Body Fractals</CardTitle>
          <CardDescription>
            Different aspects of the human body as described across traditions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(bodyLevels).map(([key, level]) => (
              <Card key={key} className="bg-card/50">
                <CardHeader>
                  <CardTitle className="text-lg">{level.name}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-2">
                  <p className="text-muted-foreground">{level.description}</p>
                  {'elements' in level && level.elements && (
                    <div className="flex flex-wrap gap-1 pt-2">
                      {level.elements.map((el, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {el}
                        </Badge>
                      ))}
                    </div>
                  )}
                  {'letters' in level && level.letters && (
                    <p className="text-xs font-mono pt-2 border-t">
                      Laegna: {level.letters.join(', ')}
                    </p>
                  )}
                  {'aspects' in level && level.aspects && (
                    <div className="pt-2 border-t space-y-1">
                      {level.aspects.map((asp, idx) => (
                        <p key={idx} className="text-xs">{asp}</p>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* I Ching elements grid */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList>
          <TabsTrigger value="all">All Elements</TabsTrigger>
          <TabsTrigger value="classical">Classical 8</TabsTrigger>
          <TabsTrigger value="extended">Extended 8</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {iChingElements.map((element) => (
              <IChingCard key={element.number} element={element} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="classical" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>The Classical 8 Trigrams</CardTitle>
              <CardDescription>
                Heaven, Earth, Thunder, Water, Mountain, Wind, Fire, and Lake - 
                the fundamental patterns of the I Ching
              </CardDescription>
            </CardHeader>
          </Card>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {iChingElements.slice(0, 8).map((element) => (
              <IChingCard key={element.number} element={element} detailed />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="extended" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>The Extended 8 Concepts</CardTitle>
              <CardDescription>
                Metal, Aether, Void, Light, Sound, Time, Spirit, and Matter - 
                expanded connections to modern and ancient understanding
              </CardDescription>
            </CardHeader>
          </Card>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {iChingElements.slice(8, 16).map((element) => (
              <IChingCard key={element.number} element={element} detailed />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Connection matrix */}
      <Card className="bg-muted/30">
        <CardHeader>
          <CardTitle>I Ching to Chakra Connections</CardTitle>
          <CardDescription>
            How the 16 I Ching elements map to the 7-chakra system and 5 material aspects
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3">I Ching</th>
                  <th className="text-left p-3">Symbol</th>
                  <th className="text-left p-3">Element</th>
                  <th className="text-left p-3">Chakra Link</th>
                  <th className="text-left p-3">Body System</th>
                  <th className="text-left p-3">Social Age</th>
                </tr>
              </thead>
              <tbody>
                {iChingElements.map((element) => (
                  <tr key={element.number} className="border-b hover:bg-muted/50">
                    <td className="p-3 font-medium">{element.name}</td>
                    <td className="p-3 text-2xl">{element.symbol}</td>
                    <td className="p-3">
                      <Badge variant="outline" className="text-xs">
                        {element.element}
                      </Badge>
                    </td>
                    <td className="p-3 font-mono text-xs">{element.chakraLink}</td>
                    <td className="p-3 text-xs">{element.bodyConnection}</td>
                    <td className="p-3 text-xs text-muted-foreground">{element.socialAge}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Tibetan connection */}
      <Card className="bg-gradient-to-br from-primary/10 to-accent/10">
        <CardHeader>
          <CardTitle>Tibetan Book of the Dead & Element Reincarnation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm leading-relaxed">
            The Tibetan tradition teaches that the material body is like a higher-level fractal element 
            compared to simple matter. When we die, the five elements (Earth, Water, Fire, Air, Space) 
            dissolve in sequence, producing specific experiences and visions in consciousness.
          </p>
          
          <div className="grid md:grid-cols-5 gap-3 pt-4">
            <ElementDissolution 
              element="Earth" 
              letter="I"
              sign="Heaviness, sinking"
              vision="Yellow light"
            />
            <ElementDissolution 
              element="Water" 
              letter="O"
              sign="Fluidity, dissolving"
              vision="White light"
            />
            <ElementDissolution 
              element="Fire" 
              letter="A"
              sign="Heat, dispersing"
              vision="Red light"
            />
            <ElementDissolution 
              element="Air" 
              letter="E"
              sign="Breath, moving"
              vision="Green light"
            />
            <ElementDissolution 
              element="Space" 
              letter="X/Y"
              sign="Consciousness, expanding"
              vision="Blue light"
            />
          </div>

          <p className="text-xs text-muted-foreground pt-4 border-t">
            These dissolutions show how the human body is itself an elemental being at a higher fractal level, 
            producing irrational chaos and reaction in our minds - the five skandhas (aggregates) 
            dissolving back into their elemental nature.
          </p>
        </CardContent>
      </Card>

      {/* Social fractals */}
      <Card>
        <CardHeader>
          <CardTitle>Fractal Levels of Organization</CardTitle>
          <CardDescription>
            The same patterns repeat at every scale of existence
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {Object.entries(socialFractals).map(([key, description]) => (
              <div key={key} className="flex items-center gap-4 p-3 rounded-lg border bg-card/50">
                <div className="w-24 text-sm font-medium capitalize">{key}</div>
                <div className="flex-1 text-sm text-muted-foreground">{description}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function IChingCard({ element, detailed = false }: { element: any; detailed?: boolean }) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-3xl">{element.symbol}</span>
              <Badge variant="outline" className="text-xs">
                #{element.number}
              </Badge>
            </div>
            <CardTitle className="text-lg">{element.name}</CardTitle>
            <p className="text-sm text-muted-foreground font-serif">{element.chinese}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {detailed && (
          <div className="text-xs space-y-1 pb-2 border-b">
            <div className="font-mono">{element.trigram}</div>
            <div className="text-muted-foreground">{element.quality}</div>
          </div>
        )}
        
        <p className="text-sm leading-relaxed">{element.description}</p>
        
        <div className="space-y-2 pt-2 border-t text-xs">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Element:</span>
            <span className="font-medium">{element.element}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Body:</span>
            <span className="font-medium">{element.bodyConnection}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Chakra:</span>
            <span className="font-mono">{element.chakraLink}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ElementDissolution({ element, letter, sign, vision }: {
  element: string;
  letter: string;
  sign: string;
  vision: string;
}) {
  return (
    <div className="p-3 rounded-lg border bg-card space-y-2 text-center">
      <div className="font-bold text-sm">{element}</div>
      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-mono font-bold mx-auto">
        {letter}
      </div>
      <div className="text-xs text-muted-foreground">{sign}</div>
      <div className="text-xs font-medium">{vision}</div>
    </div>
  );
}
