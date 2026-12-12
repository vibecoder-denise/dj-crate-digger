import { useCallback, useEffect, useRef, useState } from 'react';

interface UseResizableOptions {
  storageKey: string;
  defaultSize: number;
  minSize: number;
  maxSize: number;
  axis: 'x' | 'y';
  invert?: boolean;
}

interface UseResizableResult {
  size: number;
  isDragging: boolean;
  setSize: (value: number | ((prev: number) => number)) => void;
  handleMouseDown: (e: React.MouseEvent) => void;
}

export function useResizable({
  storageKey, defaultSize, minSize, maxSize, axis, invert = false,
}: UseResizableOptions): UseResizableResult {
  const [size, setSize] = useState<number>(() => {
    const stored = localStorage.getItem(storageKey);
    const parsed = stored !== null ? Number(stored) : NaN;
    return Number.isFinite(parsed) ? Math.max(minSize, Math.min(maxSize, parsed)) : defaultSize;
  });
  const [isDragging, setIsDragging] = useState(false);
  const startPosRef = useRef(0);
  const startSizeRef = useRef(0);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const delta = axis === 'x' ? e.clientX - startPosRef.current : e.clientY - startPosRef.current;
    const effective = invert ? -delta : delta;
    setSize(Math.max(minSize, Math.min(maxSize, startSizeRef.current + effective)));
  }, [axis, minSize, maxSize, invert]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    document.body.style.userSelect = '';
    document.body.style.cursor = '';
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('mouseup', handleMouseUp);
  }, [handleMouseMove]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    startPosRef.current = axis === 'x' ? e.clientX : e.clientY;
    startSizeRef.current = size;
    setIsDragging(true);
    document.body.style.userSelect = 'none';
    document.body.style.cursor = axis === 'x' ? 'col-resize' : 'row-resize';
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  }, [axis, size, handleMouseMove, handleMouseUp]);

  useEffect(() => {
    localStorage.setItem(storageKey, String(Math.round(size)));
  }, [storageKey, size]);

  return { size, isDragging, setSize, handleMouseDown };
}
