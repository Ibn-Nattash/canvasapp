import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CanvasState, CanvasElement, Tool, HistoryState } from '@/types/canvas';

const MAX_HISTORY = 50;

export const useCanvasStore = create<CanvasState>()(
  persist(
    (set, get) => ({
      elements: [],
      selectedId: null,
      tool: 'select' as Tool,
      strokeColor: '#000000',
      fillColor: '#ffffff',
      strokeWidth: 2,
      scale: 1,
      position: { x: 0, y: 0 },
      history: [],
      historyIndex: -1,

      addElement: (element: CanvasElement) => {
        set((state) => ({
          elements: [...state.elements, element],
        }));
      },

      updateElement: (id: string, updates: Partial<CanvasElement>) => {
        set((state) => ({
          elements: state.elements.map((el) =>
            el.id === id ? ({ ...el, ...updates } as CanvasElement) : el
          ),
        }));
      },

      deleteElement: (id: string) => {
        const state = get();
        state.saveToHistory();
        set((state) => ({
          elements: state.elements.filter((el) => el.id !== id),
          selectedId: state.selectedId === id ? null : state.selectedId,
        }));
      },

      setSelectedId: (id: string | null) => {
        set({ selectedId: id });
      },

      setTool: (tool: Tool) => {
        set({ tool, selectedId: null });
      },

      setStrokeColor: (color: string) => {
        set({ strokeColor: color });
      },

      setFillColor: (color: string) => {
        set({ fillColor: color });
      },

      setStrokeWidth: (width: number) => {
        set({ strokeWidth: width });
      },

      setScale: (scale: number) => {
        set({ scale: Math.min(Math.max(0.1, scale), 5) });
      },

      setPosition: (position: { x: number; y: number }) => {
        set({ position });
      },

      saveToHistory: () => {
        const state = get();
        const newHistory = state.history.slice(0, state.historyIndex + 1);
        const historyState: HistoryState = {
          elements: JSON.parse(JSON.stringify(state.elements)),
        };
        newHistory.push(historyState);

        if (newHistory.length > MAX_HISTORY) {
          newHistory.shift();
        }

        set({
          history: newHistory,
          historyIndex: newHistory.length - 1,
        });
      },

      undo: () => {
        const state = get();
        if (state.historyIndex > 0) {
          const newIndex = state.historyIndex - 1;
          const historyState = state.history[newIndex];
          set({
            elements: JSON.parse(JSON.stringify(historyState.elements)),
            historyIndex: newIndex,
            selectedId: null,
          });
        } else if (state.historyIndex === 0) {
          set({
            elements: [],
            historyIndex: -1,
            selectedId: null,
          });
        }
      },

      redo: () => {
        const state = get();
        if (state.historyIndex < state.history.length - 1) {
          const newIndex = state.historyIndex + 1;
          const historyState = state.history[newIndex];
          set({
            elements: JSON.parse(JSON.stringify(historyState.elements)),
            historyIndex: newIndex,
            selectedId: null,
          });
        }
      },
    }),
    {
      name: 'canvas-storage',
      partialize: (state) => ({
        elements: state.elements,
        strokeColor: state.strokeColor,
        fillColor: state.fillColor,
        strokeWidth: state.strokeWidth,
      }),
    }
  )
);
