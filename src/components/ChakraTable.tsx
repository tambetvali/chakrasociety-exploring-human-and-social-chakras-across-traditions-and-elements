import { ChakraElement } from '../data/chakraData';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';

interface ChakraTableProps {
  chakras: ChakraElement[];
  title: string;
  showTraditions?: boolean;
}

export function ChakraTable({ chakras, title, showTraditions = true }: ChakraTableProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
      
      <div className="rounded-lg border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">Letter</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Sanskrit</TableHead>
              {showTraditions && (
                <>
                  <TableHead>Platonic</TableHead>
                  <TableHead>Taoist</TableHead>
                  <TableHead>Buddhist</TableHead>
                  <TableHead>Viking</TableHead>
                </>
              )}
              <TableHead>Element</TableHead>
              <TableHead>Description</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {chakras.map((chakra, idx) => (
              <TableRow key={idx} className="hover:bg-muted/50">
                <TableCell>
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold font-mono text-white shadow-md"
                    style={{ backgroundColor: chakra.color }}
                  >
                    {chakra.letter}
                  </div>
                </TableCell>
                <TableCell className="font-medium">{chakra.name}</TableCell>
                <TableCell className="italic text-muted-foreground">{chakra.sanskrit || '—'}</TableCell>
                {showTraditions && (
                  <>
                    <TableCell className="text-sm">{chakra.plato || '—'}</TableCell>
                    <TableCell className="text-sm">{chakra.taoist || '—'}</TableCell>
                    <TableCell className="text-sm">{chakra.buddhist || '—'}</TableCell>
                    <TableHead className="text-sm">{chakra.viking || '—'}</TableHead>
                  </>
                )}
                <TableCell>
                  <span 
                    className="px-2 py-1 rounded text-xs font-medium"
                    style={{ 
                      backgroundColor: `${chakra.color}20`,
                      color: chakra.color,
                      border: `1px solid ${chakra.color}`
                    }}
                  >
                    {chakra.element || '—'}
                  </span>
                </TableCell>
                <TableCell className="text-sm max-w-xs">{chakra.description}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
