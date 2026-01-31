'use client';

import { useEffect, useRef, useState } from 'react';
import { TextElement } from '@/types/canvas';

interface Props {
  element: TextElement;
  scale: number;
  position: { x: number; y: number };
  onComplete: (text: string) => void;
  onCancel: () => void;
}

export function TextEditor({ element, scale, position, onComplete, onCancel }: Props) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useState(element.text);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
      textareaRef.current.select();
    }
  }, []);

  const handleBlur = () => {
    if (text.trim()) {
      onComplete(text);
    } else {
      onCancel();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleBlur();
    }
    if (e.key === 'Escape') {
      onCancel();
    }
  };

  const x = element.x * scale + position.x;
  const y = element.y * scale + position.y;

  return (
    <textarea
      ref={textareaRef}
      value={text}
      onChange={(e) => setText(e.target.value)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      style={{
        position: 'absolute',
        left: x,
        top: y,
        fontSize: element.fontSize * scale,
        fontFamily: element.fontFamily,
        color: element.fill,
        background: 'transparent',
        border: '1px dashed #0066ff',
        outline: 'none',
        resize: 'none',
        padding: 0,
        margin: 0,
        overflow: 'hidden',
        minWidth: '100px',
        minHeight: '30px',
        transformOrigin: 'top left',
        transform: `rotate(${element.rotation}deg)`,
      }}
    />
  );
}
