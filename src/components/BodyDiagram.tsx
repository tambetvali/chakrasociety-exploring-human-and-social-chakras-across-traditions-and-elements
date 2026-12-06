import { spatialYinChakras, spatialYangChakras } from '../data/chakraData';

export function BodyDiagram() {
  return (
    <div className="flex flex-col items-center justify-center p-8">
      <div className="relative w-64 h-[600px]">
        {/* Crown - Y */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2">
          <ChakraPoint chakra={spatialYangChakras[2]} position="crown" />
        </div>

        {/* Third Eye - X */}
        <div className="absolute top-16 left-1/2 -translate-x-1/2">
          <ChakraPoint chakra={spatialYangChakras[1]} position="thirdEye" />
        </div>

        {/* Throat - Z */}
        <div className="absolute top-32 left-1/2 -translate-x-1/2">
          <ChakraPoint chakra={spatialYangChakras[0]} position="throat" />
        </div>

        {/* Heart - E */}
        <div className="absolute top-52 left-1/2 -translate-x-1/2">
          <ChakraPoint chakra={spatialYinChakras[3]} position="heart" />
        </div>

        {/* Solar Plexus - A */}
        <div className="absolute top-72 left-1/2 -translate-x-1/2">
          <ChakraPoint chakra={spatialYinChakras[2]} position="solar" />
        </div>

        {/* Sacral - O */}
        <div className="absolute top-96 left-1/2 -translate-x-1/2">
          <ChakraPoint chakra={spatialYinChakras[1]} position="sacral" />
        </div>

        {/* Root - I */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <ChakraPoint chakra={spatialYinChakras[0]} position="root" />
        </div>

        {/* Vertical line connecting chakras */}
        <div 
          className="absolute top-8 left-1/2 w-0.5 h-[520px] -translate-x-1/2"
          style={{
            background: 'linear-gradient(to bottom, hsl(280, 65%, 70%), hsl(265, 75%, 55%), hsl(200, 85%, 55%), hsl(145, 65%, 50%), hsl(45, 100%, 55%), hsl(25, 95%, 55%), hsl(0, 85%, 45%))'
          }}
        />

        {/* Body outline (simplified) */}
        <svg 
          className="absolute inset-0 w-full h-full opacity-20"
          viewBox="0 0 100 250"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          {/* Head */}
          <circle cx="50" cy="10" r="8" />
          {/* Neck */}
          <line x1="50" y1="18" x2="50" y2="28" />
          {/* Shoulders */}
          <line x1="35" y1="30" x2="65" y2="30" />
          {/* Arms */}
          <line x1="35" y1="30" x2="25" y2="60" />
          <line x1="65" y1="30" x2="75" y2="60" />
          {/* Torso */}
          <line x1="50" y1="28" x2="50" y2="100" />
          <line x1="40" y1="30" x2="40" y2="100" />
          <line x1="60" y1="30" x2="60" y2="100" />
          {/* Legs */}
          <line x1="45" y1="100" x2="40" y2="170" />
          <line x1="55" y1="100" x2="60" y2="170" />
        </svg>
      </div>

      {/* Legend */}
      <div className="mt-8 text-center space-y-2">
        <p className="text-sm text-muted-foreground">
          <span className="font-bold">Yang (ZXY)</span> - Spiritual Head | <span className="font-bold">Yin (IOAE)</span> - Material Body
        </p>
        <p className="text-xs text-muted-foreground">
          Laegna System: T (IOAE - Yin) + R (ZXY - Yang) = 7 Chakras
        </p>
      </div>
    </div>
  );
}

interface ChakraPointProps {
  chakra: any;
  position: string;
}

function ChakraPoint({ chakra, position }: ChakraPointProps) {
  return (
    <div className="group relative flex flex-col items-center">
      <div 
        className="w-12 h-12 rounded-full flex items-center justify-center font-bold font-mono text-white shadow-2xl ring-4 ring-background transition-transform hover:scale-125 cursor-pointer"
        style={{ backgroundColor: chakra.color }}
      >
        {chakra.letter}
      </div>
      
      {/* Tooltip on hover */}
      <div className="absolute top-14 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
        <div className="bg-popover border rounded-lg p-3 shadow-xl min-w-[200px]">
          <p className="font-bold text-sm">{chakra.name}</p>
          <p className="text-xs text-muted-foreground italic">{chakra.sanskrit}</p>
          <p className="text-xs mt-1">{chakra.element}</p>
        </div>
      </div>
    </div>
  );
}
