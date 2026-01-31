'use client';

import { Line } from 'react-konva';
import { FreeDrawElement as FreeDrawElementType } from '@/types/canvas';

interface Props {
  element: FreeDrawElementType;
  isSelected: boolean;
  onSelect: () => void;
  onChange: (updates: Partial<FreeDrawElementType>) => void;
}

export function FreeDrawElement({ element, isSelected, onSelect, onChange }: Props) {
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
      tension={0.5}
      lineCap="round"
      lineJoin="round"
      globalCompositeOperation="source-over"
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
