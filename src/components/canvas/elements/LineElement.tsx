'use client';

import { Line } from 'react-konva';
import { LineElement as LineElementType } from '@/types/canvas';

interface Props {
  element: LineElementType;
  isSelected: boolean;
  onSelect: () => void;
  onChange: (updates: Partial<LineElementType>) => void;
}

export function LineElement({ element, isSelected, onSelect, onChange }: Props) {
  return (
    <Line
      id={element.id}
      x={element.x}
      y={element.y}
      points={element.points}
      stroke={element.stroke}
      strokeWidth={element.strokeWidth}
      rotation={element.rotation}
      opacity={element.opacity}
      draggable={isSelected}
      onClick={onSelect}
      onTap={onSelect}
      lineCap="round"
      lineJoin="round"
      onDragEnd={(e) => {
        onChange({
          x: e.target.x(),
          y: e.target.y(),
        });
      }}
      onTransformEnd={(e) => {
        const node = e.target;
        onChange({
          x: node.x(),
          y: node.y(),
          rotation: node.rotation(),
        });
      }}
    />
  );
}
