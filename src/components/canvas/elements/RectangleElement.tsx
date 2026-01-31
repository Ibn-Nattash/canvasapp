'use client';

import { Rect } from 'react-konva';
import { RectangleElement as RectangleElementType } from '@/types/canvas';

interface Props {
  element: RectangleElementType;
  isSelected: boolean;
  onSelect: () => void;
  onChange: (updates: Partial<RectangleElementType>) => void;
}

export function RectangleElement({ element, isSelected, onSelect, onChange }: Props) {
  return (
    <Rect
      id={element.id}
      x={element.x}
      y={element.y}
      width={element.width}
      height={element.height}
      fill={element.fill}
      stroke={element.stroke}
      strokeWidth={element.strokeWidth}
      rotation={element.rotation}
      opacity={element.opacity}
      draggable={isSelected}
      onClick={onSelect}
      onTap={onSelect}
      onDragEnd={(e) => {
        onChange({
          x: e.target.x(),
          y: e.target.y(),
        });
      }}
      onTransformEnd={(e) => {
        const node = e.target;
        const scaleX = node.scaleX();
        const scaleY = node.scaleY();
        node.scaleX(1);
        node.scaleY(1);
        onChange({
          x: node.x(),
          y: node.y(),
          width: Math.max(5, node.width() * scaleX),
          height: Math.max(5, node.height() * scaleY),
          rotation: node.rotation(),
        });
      }}
    />
  );
}
