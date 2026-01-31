'use client';

import { Text } from 'react-konva';
import { TextElement as TextElementType } from '@/types/canvas';

interface Props {
  element: TextElementType;
  isSelected: boolean;
  onSelect: () => void;
  onChange: (updates: Partial<TextElementType>) => void;
  onDblClick: () => void;
}

export function TextElement({ element, isSelected, onSelect, onChange, onDblClick }: Props) {
  return (
    <Text
      id={element.id}
      x={element.x}
      y={element.y}
      text={element.text}
      fontSize={element.fontSize}
      fontFamily={element.fontFamily}
      fill={element.fill}
      rotation={element.rotation}
      opacity={element.opacity}
      draggable={isSelected}
      onClick={onSelect}
      onTap={onSelect}
      onDblClick={onDblClick}
      onDblTap={onDblClick}
      width={element.width}
      onDragEnd={(e) => {
        onChange({
          x: e.target.x(),
          y: e.target.y(),
        });
      }}
      onTransformEnd={(e) => {
        const node = e.target;
        const scaleX = node.scaleX();
        node.scaleX(1);
        node.scaleY(1);
        onChange({
          x: node.x(),
          y: node.y(),
          width: Math.max(20, (element.width || node.width()) * scaleX),
          rotation: node.rotation(),
        });
      }}
    />
  );
}
