'use client';

import { Arrow } from 'react-konva';
import { ArrowElement as ArrowElementType } from '@/types/canvas';

interface Props {
  element: ArrowElementType;
  isSelected: boolean;
  onSelect: () => void;
  onChange: (updates: Partial<ArrowElementType>) => void;
}

export function ArrowElement({ element, isSelected, onSelect, onChange }: Props) {
  return (
    <Arrow
      id={element.id}
      x={element.x}
      y={element.y}
      points={element.points}
      stroke={element.stroke}
      strokeWidth={element.strokeWidth}
      fill={element.stroke}
      rotation={element.rotation}
      opacity={element.opacity}
      draggable={isSelected}
      onClick={onSelect}
      onTap={onSelect}
      pointerLength={10}
      pointerWidth={10}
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
