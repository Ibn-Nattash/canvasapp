'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useCanvasStore } from '@/store/canvas-store';
import { Toolbar } from '@/components/toolbar/Toolbar';

const InfiniteCanvas = dynamic(
  () => import('@/components/canvas/InfiniteCanvas').then((mod) => mod.InfiniteCanvas),
  { ssr: false }
);

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const { selectedId, deleteElement, undo, redo, setTool, setSelectedId } = useCanvasStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedId) {
          deleteElement(selectedId);
        }
      }

      if (e.key === 'z' && (e.ctrlKey || e.metaKey) && !e.shiftKey) {
        e.preventDefault();
        undo();
      }

      if (
        (e.key === 'y' && (e.ctrlKey || e.metaKey)) ||
        (e.key === 'z' && (e.ctrlKey || e.metaKey) && e.shiftKey)
      ) {
        e.preventDefault();
        redo();
      }

      if (e.key === 'Escape') {
        setSelectedId(null);
        setTool('select');
      }

      if (e.key === 'v' || e.key === 'V') {
        setTool('select');
      }

      if (e.key === 'p' || e.key === 'P') {
        setTool('pen');
      }

      if (e.key === 't' || e.key === 'T') {
        setTool('text');
      }

      if (e.key === 'r' || e.key === 'R') {
        setTool('rectangle');
      }

      if (e.key === 'c' || e.key === 'C') {
        setTool('circle');
      }

      if (e.key === 'l' || e.key === 'L') {
        setTool('line');
      }

      if (e.key === 'a' || e.key === 'A') {
        setTool('arrow');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedId, deleteElement, undo, redo, setTool, setSelectedId]);

  if (!mounted) {
    return (
      <div className="w-screen h-screen flex items-center justify-center bg-gray-100">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <main className="w-screen h-screen overflow-hidden">
      <Toolbar />
      <InfiniteCanvas />
    </main>
  );
}
