'use client';

import { useCallback, useRef, useState } from 'react';
import { KonvaEventObject } from 'konva/lib/Node';
import { v4 as uuidv4 } from 'uuid';
import { useCanvasStore } from '@/store/canvas-store';
import { CanvasElement, Tool } from '@/types/canvas';

interface DrawingState {
  isDrawing: boolean;
  startX: number;
  startY: number;
  currentElement: CanvasElement | null;
}

export function useCanvasHandlers() {
  const {
    tool,
    strokeColor,
    fillColor,
    strokeWidth,
    scale,
    position,
    addElement,
    updateElement,
    setSelectedId,
    saveToHistory,
  } = useCanvasStore();

  const [drawingState, setDrawingState] = useState<DrawingState>({
    isDrawing: false,
    startX: 0,
    startY: 0,
    currentElement: null,
  });

  const stageRef = useRef<any>(null);

  const getPointerPosition = useCallback(
    (e: KonvaEventObject<MouseEvent | TouchEvent>) => {
      const stage = e.target.getStage();
      if (!stage) return { x: 0, y: 0 };
      const pointerPos = stage.getPointerPosition();
      if (!pointerPos) return { x: 0, y: 0 };
      return {
        x: (pointerPos.x - position.x) / scale,
        y: (pointerPos.y - position.y) / scale,
      };
    },
    [position, scale]
  );

  const createBaseElement = useCallback(
    (x: number, y: number) => ({
      id: uuidv4(),
      x,
      y,
      rotation: 0,
      fill: fillColor,
      stroke: strokeColor,
      strokeWidth,
      opacity: 1,
    }),
    [fillColor, strokeColor, strokeWidth]
  );

  const handleMouseDown = useCallback(
    (e: KonvaEventObject<MouseEvent | TouchEvent>) => {
      if (tool === 'select') {
        const clickedOnEmpty = e.target === e.target.getStage();
        if (clickedOnEmpty) {
          setSelectedId(null);
        }
        return;
      }

      const pos = getPointerPosition(e);
      const baseElement = createBaseElement(pos.x, pos.y);

      let newElement: CanvasElement | null = null;

      switch (tool) {
        case 'pen':
          newElement = {
            ...baseElement,
            type: 'freedraw',
            points: [0, 0],
            fill: '',
          };
          break;
        case 'rectangle':
          newElement = {
            ...baseElement,
            type: 'rectangle',
            width: 0,
            height: 0,
          };
          break;
        case 'circle':
          newElement = {
            ...baseElement,
            type: 'circle',
            radiusX: 0,
            radiusY: 0,
          };
          break;
        case 'line':
          newElement = {
            ...baseElement,
            type: 'line',
            points: [0, 0, 0, 0],
            fill: '',
          };
          break;
        case 'arrow':
          newElement = {
            ...baseElement,
            type: 'arrow',
            points: [0, 0, 0, 0],
            fill: '',
          };
          break;
        case 'text':
          newElement = {
            ...baseElement,
            type: 'text',
            text: 'Double-click to edit',
            fontSize: 20,
            fontFamily: 'Arial',
            fill: strokeColor,
            stroke: '',
            strokeWidth: 0,
          };
          saveToHistory();
          addElement(newElement);
          setSelectedId(newElement.id);
          return;
      }

      if (newElement) {
        setDrawingState({
          isDrawing: true,
          startX: pos.x,
          startY: pos.y,
          currentElement: newElement,
        });
        addElement(newElement);
      }
    },
    [tool, getPointerPosition, createBaseElement, addElement, setSelectedId, saveToHistory, strokeColor]
  );

  const handleMouseMove = useCallback(
    (e: KonvaEventObject<MouseEvent | TouchEvent>) => {
      if (!drawingState.isDrawing || !drawingState.currentElement) return;

      const pos = getPointerPosition(e);
      const { startX, startY, currentElement } = drawingState;

      switch (currentElement.type) {
        case 'freedraw':
          const newPoints = [
            ...currentElement.points,
            pos.x - currentElement.x,
            pos.y - currentElement.y,
          ];
          updateElement(currentElement.id, { points: newPoints });
          setDrawingState((prev) => ({
            ...prev,
            currentElement: { ...currentElement, points: newPoints },
          }));
          break;

        case 'rectangle':
          updateElement(currentElement.id, {
            width: pos.x - startX,
            height: pos.y - startY,
          });
          break;

        case 'circle':
          const radiusX = Math.abs(pos.x - startX);
          const radiusY = Math.abs(pos.y - startY);
          updateElement(currentElement.id, {
            x: startX,
            y: startY,
            radiusX,
            radiusY,
          });
          break;

        case 'line':
        case 'arrow':
          updateElement(currentElement.id, {
            points: [0, 0, pos.x - startX, pos.y - startY],
          });
          break;
      }
    },
    [drawingState, getPointerPosition, updateElement]
  );

  const handleMouseUp = useCallback(() => {
    if (drawingState.isDrawing && drawingState.currentElement) {
      saveToHistory();
    }
    setDrawingState({
      isDrawing: false,
      startX: 0,
      startY: 0,
      currentElement: null,
    });
  }, [drawingState, saveToHistory]);

  const handleWheel = useCallback(
    (e: KonvaEventObject<WheelEvent>) => {
      e.evt.preventDefault();
      const { setScale, setPosition } = useCanvasStore.getState();

      const stage = e.target.getStage();
      if (!stage) return;

      const oldScale = scale;
      const pointer = stage.getPointerPosition();
      if (!pointer) return;

      const mousePointTo = {
        x: (pointer.x - position.x) / oldScale,
        y: (pointer.y - position.y) / oldScale,
      };

      const direction = e.evt.deltaY > 0 ? -1 : 1;
      const scaleBy = 1.1;
      const newScale = direction > 0 ? oldScale * scaleBy : oldScale / scaleBy;
      const clampedScale = Math.min(Math.max(0.1, newScale), 5);

      const newPos = {
        x: pointer.x - mousePointTo.x * clampedScale,
        y: pointer.y - mousePointTo.y * clampedScale,
      };

      setScale(clampedScale);
      setPosition(newPos);
    },
    [scale, position]
  );

  return {
    stageRef,
    drawingState,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    handleWheel,
  };
}
