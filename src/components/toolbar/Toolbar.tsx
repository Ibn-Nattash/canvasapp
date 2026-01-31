'use client';

import {
  MousePointer2,
  Pencil,
  Type,
  Undo2,
  Redo2,
  Trash2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { useCanvasStore } from '@/store/canvas-store';
import { ColorPicker } from './ColorPicker';
import { ShapePicker } from './ShapePicker';
import { ImageUpload } from './ImageUpload';
import { Tool } from '@/types/canvas';

export function Toolbar() {
  const {
    tool,
    setTool,
    strokeColor,
    setStrokeColor,
    fillColor,
    setFillColor,
    strokeWidth,
    setStrokeWidth,
    scale,
    setScale,
    selectedId,
    deleteElement,
    undo,
    redo,
    history,
    historyIndex,
  } = useCanvasStore();

  const handleDelete = () => {
    if (selectedId) {
      deleteElement(selectedId);
    }
  };

  const handleZoomIn = () => {
    setScale(scale * 1.2);
  };

  const handleZoomOut = () => {
    setScale(scale / 1.2);
  };

  const handleResetZoom = () => {
    setScale(1);
  };

  const canUndo = historyIndex >= 0;
  const canRedo = historyIndex < history.length - 1;

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-white rounded-lg shadow-lg border p-2 flex items-center gap-2">
      {/* Selection */}
      <Button
        variant={tool === 'select' ? 'default' : 'outline'}
        size="icon"
        onClick={() => setTool('select')}
        title="Select (V)"
      >
        <MousePointer2 className="w-4 h-4" />
      </Button>

      <div className="w-px h-6 bg-gray-200" />

      {/* Drawing Tools */}
      <Button
        variant={tool === 'pen' ? 'default' : 'outline'}
        size="icon"
        onClick={() => setTool('pen')}
        title="Pen (P)"
      >
        <Pencil className="w-4 h-4" />
      </Button>

      <ShapePicker currentTool={tool} onSelectTool={setTool} />

      <Button
        variant={tool === 'text' ? 'default' : 'outline'}
        size="icon"
        onClick={() => setTool('text')}
        title="Text (T)"
      >
        <Type className="w-4 h-4" />
      </Button>

      <ImageUpload />

      <div className="w-px h-6 bg-gray-200" />

      {/* Colors */}
      <ColorPicker
        color={strokeColor}
        onChange={setStrokeColor}
        label="Stroke Color"
      />
      <ColorPicker color={fillColor} onChange={setFillColor} label="Fill Color" />

      <div className="w-px h-6 bg-gray-200" />

      {/* Stroke Width */}
      <div className="flex items-center gap-2 w-32">
        <span className="text-xs text-gray-500 w-8">{strokeWidth}px</span>
        <Slider
          value={[strokeWidth]}
          onValueChange={([value]) => setStrokeWidth(value)}
          min={1}
          max={20}
          step={1}
          className="w-full"
        />
      </div>

      <div className="w-px h-6 bg-gray-200" />

      {/* Undo/Redo */}
      <Button
        variant="outline"
        size="icon"
        onClick={undo}
        disabled={!canUndo}
        title="Undo (Ctrl+Z)"
      >
        <Undo2 className="w-4 h-4" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        onClick={redo}
        disabled={!canRedo}
        title="Redo (Ctrl+Y)"
      >
        <Redo2 className="w-4 h-4" />
      </Button>

      <div className="w-px h-6 bg-gray-200" />

      {/* Delete */}
      <Button
        variant="outline"
        size="icon"
        onClick={handleDelete}
        disabled={!selectedId}
        title="Delete (Delete)"
      >
        <Trash2 className="w-4 h-4" />
      </Button>

      <div className="w-px h-6 bg-gray-200" />

      {/* Zoom */}
      <Button variant="outline" size="icon" onClick={handleZoomOut} title="Zoom Out">
        <ZoomOut className="w-4 h-4" />
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={handleResetZoom}
        className="text-xs w-14"
        title="Reset Zoom"
      >
        {Math.round(scale * 100)}%
      </Button>
      <Button variant="outline" size="icon" onClick={handleZoomIn} title="Zoom In">
        <ZoomIn className="w-4 h-4" />
      </Button>
    </div>
  );
}
