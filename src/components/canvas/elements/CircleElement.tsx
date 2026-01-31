'use client';

import { Ellipse } from 'react-konva';
import { CircleElement as CircleElementType } from '@/types/canvas';

interface Props {
  element: CircleElementType;
  isSelected: boolean;
  onSelect: () => void;
  onChange: (updates: Partial<CircleElementType>) => void;
}

export function CircleElement({ element, isSelected, onSelect, onChange }: Props) {
  return (
    <Ellipse
      id={element.id}
      x={element.x}
      y={element.y}
      radiusX={element.radiusX}
      radiusY={element.radiusY}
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
          radiusX: Math.max(5, element.radiusX * scaleX),
          radiusY: Math.max(5, element.radiusY * scaleY),
          rotation: node.rotation(),
        });
      }}
    />
  );
}
