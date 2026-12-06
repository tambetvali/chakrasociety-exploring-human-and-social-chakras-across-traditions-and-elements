import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ChakraElement } from '../data/chakraData';

interface ChakraCardProps {
  chakra: ChakraElement;
  variant?: 'default' | 'compact' | 'detailed';
}

export function ChakraCard({ chakra, variant = 'default' }: ChakraCardProps) {
  return (
    <Card 
      className="relative overflow-hidden border-2 transition-all hover:scale-105 hover:shadow-xl"
      style={{ borderColor: chakra.color }}
    >
      {/* Chakra color indicator */}
      <div 
        className="absolute top-0 left-0 w-2 h-full"
        style={{ backgroundColor: chakra.color }}
      />
      
      <CardHeader className="pl-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center text-2xl font-bold font-mono shadow-lg"
              style={{ 
                backgroundColor: chakra.color,
                color: 'white',
                textShadow: '0 2px 4px rgba(0,0,0,0.3)'
              }}
            >
              {chakra.letter}
            </div>
            <div>
              <CardTitle className="text-xl">{chakra.name}</CardTitle>
              {chakra.sanskrit && (
                <p className="text-sm text-muted-foreground italic">{chakra.sanskrit}</p>
              )}
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pl-6 space-y-3">
        <p className="text-sm leading-relaxed">{chakra.description}</p>
        
        {variant === 'detailed' && (
          <div className="space-y-2 pt-2 border-t">
            {chakra.plato && (
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Platonic:</span>
                <span className="font-medium">{chakra.plato}</span>
              </div>
            )}
            {chakra.taoist && (
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Taoist:</span>
                <span className="font-medium">{chakra.taoist}</span>
              </div>
            )}
            {chakra.buddhist && (
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Buddhist:</span>
                <span className="font-medium">{chakra.buddhist}</span>
              </div>
            )}
            {chakra.viking && (
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Viking:</span>
                <span className="font-medium">{chakra.viking}</span>
              </div>
            )}
          </div>
        )}

        <div className="flex flex-wrap gap-2 pt-2">
          {chakra.element && (
            <Badge variant="secondary" className="text-xs">
              {chakra.element}
            </Badge>
          )}
          {chakra.frequency && (
            <Badge variant="outline" className="text-xs">
              {chakra.frequency}
            </Badge>
          )}
          {chakra.era && (
            <Badge variant="outline" className="text-xs">
              {chakra.era}
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
