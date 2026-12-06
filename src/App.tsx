import { useState } from 'react';
import { PersonalChakras } from './pages/PersonalChakras';
import { SocialChakras } from './pages/SocialChakras';
import { IChingElements } from './pages/IChingElements';
import { HolisticTable } from './pages/HolisticTable';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';

type Page = 'home' | 'holistic' | 'personal' | 'social' | 'iching';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setCurrentPage('home')}
                className="text-xl font-bold tracking-tight hover:text-primary transition-colors"
              >
                ChakraSociety
              </button>
              <span className="font-mono text-xs text-muted-foreground hidden sm:inline">
                IOAEZXY
              </span>
            </div>
            
            <div className="flex items-center gap-2">
              <Button 
                variant={currentPage === 'holistic' ? 'default' : 'ghost'}
                onClick={() => setCurrentPage('holistic')}
                size="sm"
              >
                Holistic
              </Button>
              <Button 
                variant={currentPage === 'personal' ? 'default' : 'ghost'}
                onClick={() => setCurrentPage('personal')}
                size="sm"
              >
                Personal
              </Button>
              <Button 
                variant={currentPage === 'social' ? 'default' : 'ghost'}
                onClick={() => setCurrentPage('social')}
                size="sm"
              >
                Social
              </Button>
              <Button 
                variant={currentPage === 'iching' ? 'default' : 'ghost'}
                onClick={() => setCurrentPage('iching')}
                size="sm"
              >
                I Ching
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main>
        {currentPage === 'home' && <HomePage setPage={setCurrentPage} />}
        {currentPage === 'holistic' && <HolisticTable />}
        {currentPage === 'personal' && <PersonalChakras />}
        {currentPage === 'social' && <SocialChakras />}
        {currentPage === 'iching' && <IChingElements />}
      </main>

      {/* Footer */}
      <footer className="border-t mt-20">
        <div className="container mx-auto px-4 py-8 text-center text-sm text-muted-foreground">
          <p>ChakraSociety - Exploring Human and Social Chakras Across Traditions</p>
          <p className="text-xs mt-2">
            Integrating Sanskrit, Platonic, Taoist, Buddhist, Viking wisdom with the Laegna system (IOAEZXY)
          </p>
        </div>
      </footer>
    </div>
  );
}

function HomePage({ setPage }: { setPage: (page: Page) => void }) {
  return (
    <div className="container mx-auto px-4 py-12 space-y-12">
      {/* Hero */}
      <div className="text-center space-y-6 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
          ChakraSociety
        </h1>
        <div className="flex items-center justify-center gap-4 text-4xl font-mono">
          <span style={{ color: 'hsl(0, 85%, 45%)' }}>I</span>
          <span style={{ color: 'hsl(25, 95%, 55%)' }}>O</span>
          <span style={{ color: 'hsl(45, 100%, 55%)' }}>A</span>
          <span style={{ color: 'hsl(145, 65%, 50%)' }}>E</span>
          <span style={{ color: 'hsl(200, 85%, 55%)' }}>Z</span>
          <span style={{ color: 'hsl(265, 75%, 55%)' }}>X</span>
          <span style={{ color: 'hsl(280, 65%, 70%)' }}>Y</span>
        </div>
        <p className="text-xl text-muted-foreground leading-relaxed">
          Exploring the intricate connections between personal chakras, social evolution, 
          and universal wisdom traditions. Discover how the Laegna system (IOAEZXY) 
          maps consciousness from individual to planetary scales.
        </p>
      </div>

      {/* Quick access cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        <Card 
          className="p-6 cursor-pointer hover:shadow-xl transition-all hover:scale-105 bg-gradient-to-br from-primary/20 to-accent/20"
          onClick={() => setPage('holistic')}
        >
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-2xl">🔮</span>
            </div>
            <h3 className="text-2xl font-bold">Holistic Table</h3>
            <p className="text-sm text-muted-foreground">
              The complete integrated system. All 6 sections connected from feet (I) to crown (Y). 
              Click elements for deep information across all traditions.
            </p>
            <Button className="w-full">View Complete System →</Button>
          </div>
        </Card>

        <Card 
          className="p-6 cursor-pointer hover:shadow-xl transition-all hover:scale-105 bg-gradient-to-br from-card to-card/50"
          onClick={() => setPage('personal')}
        >
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="text-2xl">🧘</span>
            </div>
            <h3 className="text-2xl font-bold">Personal Chakras</h3>
            <p className="text-sm text-muted-foreground">
              Explore the 7 biological chakras (IOAEZXY) and 5 material aspects. 
              Understand Spatial Yin/Yang, Temporal movements, and the Material Yang robot consciousness.
            </p>
            <Button className="w-full">Explore Personal System →</Button>
          </div>
        </Card>

        <Card 
          className="p-6 cursor-pointer hover:shadow-xl transition-all hover:scale-105 bg-gradient-to-br from-card to-card/50"
          onClick={() => setPage('social')}
        >
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
              <span className="text-2xl">🌍</span>
            </div>
            <h3 className="text-2xl font-bold">Social Chakras</h3>
            <p className="text-sm text-muted-foreground">
              Discover how societies mirror individual chakra development. 
              Trace collective evolution from tribal roots to universal consciousness.
            </p>
            <Button variant="secondary" className="w-full">Explore Social Evolution →</Button>
          </div>
        </Card>

        <Card 
          className="p-6 cursor-pointer hover:shadow-xl transition-all hover:scale-105 bg-gradient-to-br from-card to-card/50"
          onClick={() => setPage('iching')}
        >
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-full bg-chart-3/20 flex items-center justify-center">
              <span className="text-2xl">☯</span>
            </div>
            <h3 className="text-2xl font-bold">I Ching Elements</h3>
            <p className="text-sm text-muted-foreground">
              Connect 16 I Ching concepts to body systems and chakras. 
              Understand material, spiritual, and temporal body fractals.
            </p>
            <Button variant="outline" className="w-full">Explore I Ching →</Button>
          </div>
        </Card>
      </div>

      {/* Key concepts */}
      <div className="max-w-4xl mx-auto space-y-6">
        <h2 className="text-3xl font-bold text-center">Core Concepts</h2>
        
        <div className="grid md:grid-cols-2 gap-4">
          <ConceptCard 
            title="Laegna System (IOAEZXY)"
            description="T (IOAE - Yin) represents the four lower chakras and material aspects. R (ZXY - Yang) represents the three upper chakras and spiritual consciousness."
          />
          <ConceptCard 
            title="Material Yang - The Robot"
            description="The X chakra (Third Eye) contains three aspects: Space (Yang), Aether (Tao), and Metal (Yin). This is the scientific-robotic chakra - Machina ex Human."
          />
          <ConceptCard 
            title="Temporal Aspects"
            description="Hands (xyz) represent temporal yang - motion towards ideals. Feet (ioae) represent temporal yin - change through position and movement."
          />
          <ConceptCard 
            title="Fractal Nature"
            description="The same chakra pattern repeats at every scale: individual → family → tribe → society → planetary → universal consciousness."
          />
        </div>
      </div>

      {/* Tradition symbols */}
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <h3 className="text-2xl font-bold">Integrating Wisdom Traditions</h3>
        <div className="flex flex-wrap justify-center gap-6 text-sm">
          <TraditionBadge name="Sanskrit" symbol="ॐ" />
          <TraditionBadge name="Platonic" symbol="Φ" />
          <TraditionBadge name="Taoist" symbol="☯" />
          <TraditionBadge name="Buddhist" symbol="☸" />
          <TraditionBadge name="Viking" symbol="ᚦ" />
          <TraditionBadge name="I Ching" symbol="☰" />
        </div>
      </div>

      {/* Cheat sheet reference */}
      <Card className="max-w-3xl mx-auto p-6 bg-muted/30">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
            <span className="text-2xl">📊</span>
          </div>
          <div className="space-y-2">
            <h4 className="font-bold">Reference Materials</h4>
            <p className="text-sm text-muted-foreground">
              This system is based on extensive research including the SpiReason framework, 
              SpiBody maps, and Laegna tautology. Each page contains detailed tables, 
              cheat sheets, and cross-tradition comparisons.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

function ConceptCard({ title, description }: { title: string; description: string }) {
  return (
    <Card className="p-4 bg-muted/30">
      <h4 className="font-bold mb-2">{title}</h4>
      <p className="text-sm text-muted-foreground">{description}</p>
    </Card>
  );
}

function TraditionBadge({ name, symbol }: { name: string; symbol: string }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-full border bg-card">
      <span className="text-xl">{symbol}</span>
      <span className="font-medium">{name}</span>
    </div>
  );
}

export default App; 