'use client';

import { useRef } from 'react';
import { ImageIcon } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { Button } from '@/components/ui/button';
import { useCanvasStore } from '@/store/canvas-store';
import { ImageElement } from '@/types/canvas';

export function ImageUpload() {
  const inputRef = useRef<HTMLInputElement>(null);
  const { addElement, saveToHistory, strokeColor, fillColor, strokeWidth } = useCanvasStore();

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const src = event.target?.result as string;

      const img = new Image();
      img.onload = () => {
        const maxSize = 400;
        let width = img.width;
        let height = img.height;

        if (width > maxSize || height > maxSize) {
          const ratio = Math.min(maxSize / width, maxSize / height);
          width = width * ratio;
          height = height * ratio;
        }

        const element: ImageElement = {
          id: uuidv4(),
          type: 'image',
          x: window.innerWidth / 2 - width / 2,
          y: window.innerHeight / 2 - height / 2,
          width,
          height,
          src,
          rotation: 0,
          fill: fillColor,
          stroke: strokeColor,
          strokeWidth,
          opacity: 1,
        };

        saveToHistory();
        addElement(element);
      };
      img.src = src;
    };
    reader.readAsDataURL(file);

    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
      <Button variant="outline" size="icon" onClick={handleClick} title="Add Image">
        <ImageIcon className="w-4 h-4" />
      </Button>
    </>
  );
}
