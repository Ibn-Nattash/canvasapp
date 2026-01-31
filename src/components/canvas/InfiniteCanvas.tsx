'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { Stage, Layer, Transformer } from 'react-konva';
import Konva from 'konva';
import { useCanvasStore } from '@/store/canvas-store';
import { useCanvasHandlers } from '@/hooks/useCanvasHandlers';
import {
  RectangleElement,
  CircleElement,
  LineElement,
  ArrowElement,
  FreeDrawElement,
  TextElement,
  ImageElement,
} from './elements';
import { TextEditor } from './TextEditor';
import { CanvasElement, TextElement as TextElementType } from '@/types/canvas';

export function InfiniteCanvas() {
  const {
    elements,
    selectedId,
    tool,
    scale,
    position,
    setSelectedId,
    updateElement,
    setPosition,
    saveToHistory,
  } = useCanvasStore();

  const { handleMouseDown, handleMouseMove, handleMouseUp, handleWheel } =
    useCanvasHandlers();

  const stageRef = useRef<Konva.Stage>(null);
  const transformerRef = useRef<Konva.Transformer>(null);
  const [stageSize, setStageSize] = useState({ width: 0, height: 0 });
  const [editingTextId, setEditingTextId] = useState<string | null>(null);
  const [isPanning, setIsPanning] = useState(false);
  const lastPanPosition = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const updateSize = () => {
      setStageSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  useEffect(() => {
    if (transformerRef.current && stageRef.current) {
      if (selectedId) {
        const selectedNode = stageRef.current.findOne(`#${selectedId}`);
        if (selectedNode) {
          transformerRef.current.nodes([selectedNode]);
          transformerRef.current.getLayer()?.batchDraw();
        }
      } else {
        transformerRef.current.nodes([]);
        transformerRef.current.getLayer()?.batchDraw();
      }
    }
  }, [selectedId, elements]);

  const handleElementChange = useCallback(
    (id: string, updates: Partial<CanvasElement>) => {
      updateElement(id, updates);
    },
    [updateElement]
  );

  const handleElementSelect = useCallback(
    (id: string) => {
      if (tool === 'select') {
        setSelectedId(id);
      }
    },
    [tool, setSelectedId]
  );

  const handleTextDblClick = useCallback((id: string) => {
    setEditingTextId(id);
  }, []);

  const handleTextEditComplete = useCallback(
    (id: string, newText: string) => {
      saveToHistory();
      updateElement(id, { text: newText });
      setEditingTextId(null);
    },
    [updateElement, saveToHistory]
  );

  const handleStageDragStart = useCallback(
    (e: Konva.KonvaEventObject<DragEvent>) => {
      if (e.target === stageRef.current) {
        setIsPanning(true);
      }
    },
    []
  );

  const handleStageDragEnd = useCallback(
    (e: Konva.KonvaEventObject<DragEvent>) => {
      if (e.target === stageRef.current) {
        setIsPanning(false);
        setPosition({
          x: e.target.x(),
          y: e.target.y(),
        });
      }
    },
    [setPosition]
  );

  const renderElement = (element: CanvasElement) => {
    const isSelected = selectedId === element.id;
    const props = {
      key: element.id,
      element,
      isSelected,
      onSelect: () => handleElementSelect(element.id),
      onChange: (updates: Partial<CanvasElement>) =>
        handleElementChange(element.id, updates),
    };

    switch (element.type) {
      case 'rectangle':
        return <RectangleElement {...props} element={element} />;
      case 'circle':
        return <CircleElement {...props} element={element} />;
      case 'line':
        return <LineElement {...props} element={element} />;
      case 'arrow':
        return <ArrowElement {...props} element={element} />;
      case 'freedraw':
        return <FreeDrawElement {...props} element={element} />;
      case 'text':
        return (
          <TextElement
            {...props}
            element={element}
            onDblClick={() => handleTextDblClick(element.id)}
          />
        );
      case 'image':
        return <ImageElement {...props} element={element} />;
      default:
        return null;
    }
  };

  const editingElement = editingTextId
    ? (elements.find((el) => el.id === editingTextId) as TextElementType | undefined)
    : null;

  return (
    <div className="w-full h-full overflow-hidden bg-gray-100">
      <Stage
        ref={stageRef}
        width={stageSize.width}
        height={stageSize.height}
        scaleX={scale}
        scaleY={scale}
        x={position.x}
        y={position.y}
        draggable={tool === 'select'}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchStart={handleMouseDown}
        onTouchMove={handleMouseMove}
        onTouchEnd={handleMouseUp}
        onWheel={handleWheel}
        onDragStart={handleStageDragStart}
        onDragEnd={handleStageDragEnd}
        style={{ cursor: tool === 'select' ? 'grab' : 'crosshair' }}
      >
        <Layer>
          {elements.map(renderElement)}
          <Transformer
            ref={transformerRef}
            boundBoxFunc={(oldBox, newBox) => {
              if (newBox.width < 5 || newBox.height < 5) {
                return oldBox;
              }
              return newBox;
            }}
            onTransformStart={() => saveToHistory()}
          />
        </Layer>
      </Stage>

      {editingElement && (
        <TextEditor
          element={editingElement}
          scale={scale}
          position={position}
          onComplete={(text) => handleTextEditComplete(editingTextId!, text)}
          onCancel={() => setEditingTextId(null)}
        />
      )}
    </div>
  );
}
