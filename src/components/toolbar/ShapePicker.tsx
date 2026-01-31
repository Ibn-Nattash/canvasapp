'use client';

import { Square, Circle, Minus, ArrowRight } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Tool } from '@/types/canvas';

interface Props {
  currentTool: Tool;
  onSelectTool: (tool: Tool) => void;
}

const shapeTools: { tool: Tool; icon: React.ReactNode; label: string }[] = [
  { tool: 'rectangle', icon: <Square className="w-4 h-4" />, label: 'Rectangle' },
  { tool: 'circle', icon: <Circle className="w-4 h-4" />, label: 'Circle' },
  { tool: 'line', icon: <Minus className="w-4 h-4" />, label: 'Line' },
  { tool: 'arrow', icon: <ArrowRight className="w-4 h-4" />, label: 'Arrow' },
];

export function ShapePicker({ currentTool, onSelectTool }: Props) {
  const currentShape = shapeTools.find((s) => s.tool === currentTool) || shapeTools[0];
  const isShapeSelected = shapeTools.some((s) => s.tool === currentTool);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant={isShapeSelected ? 'default' : 'outline'}
          size="icon"
          title="Shapes"
        >
          {currentShape.icon}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        {shapeTools.map((shape) => (
          <DropdownMenuItem
            key={shape.tool}
            onClick={() => onSelectTool(shape.tool)}
            className="flex items-center gap-2"
          >
            {shape.icon}
            <span>{shape.label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
