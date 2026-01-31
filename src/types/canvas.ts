export type Tool =
  | 'select'
  | 'pen'
  | 'rectangle'
  | 'circle'
  | 'line'
  | 'arrow'
  | 'text'
  | 'image';

export interface BaseElement {
  id: string;
  type: string;
  x: number;
  y: number;
  rotation: number;
  fill: string;
  stroke: string;
  strokeWidth: number;
  opacity: number;
}

export interface RectangleElement extends BaseElement {
  type: 'rectangle';
  width: number;
  height: number;
}

export interface CircleElement extends BaseElement {
  type: 'circle';
  radiusX: number;
  radiusY: number;
}

export interface LineElement extends BaseElement {
  type: 'line';
  points: number[];
}

export interface ArrowElement extends BaseElement {
  type: 'arrow';
  points: number[];
}

export interface FreeDrawElement extends BaseElement {
  type: 'freedraw';
  points: number[];
}

export interface TextElement extends BaseElement {
  type: 'text';
  text: string;
  fontSize: number;
  fontFamily: string;
  width?: number;
}

export interface ImageElement extends BaseElement {
  type: 'image';
  src: string;
  width: number;
  height: number;
}

export type CanvasElement =
  | RectangleElement
  | CircleElement
  | LineElement
  | ArrowElement
  | FreeDrawElement
  | TextElement
  | ImageElement;

export interface HistoryState {
  elements: CanvasElement[];
}

export interface CanvasState {
  elements: CanvasElement[];
  selectedId: string | null;
  tool: Tool;
  strokeColor: string;
  fillColor: string;
  strokeWidth: number;
  scale: number;
  position: { x: number; y: number };
  history: HistoryState[];
  historyIndex: number;

  // Actions
  addElement: (element: CanvasElement) => void;
  updateElement: (id: string, updates: Partial<CanvasElement>) => void;
  deleteElement: (id: string) => void;
  setSelectedId: (id: string | null) => void;
  setTool: (tool: Tool) => void;
  setStrokeColor: (color: string) => void;
  setFillColor: (color: string) => void;
  setStrokeWidth: (width: number) => void;
  setScale: (scale: number) => void;
  setPosition: (position: { x: number; y: number }) => void;
  undo: () => void;
  redo: () => void;
  saveToHistory: () => void;
}
