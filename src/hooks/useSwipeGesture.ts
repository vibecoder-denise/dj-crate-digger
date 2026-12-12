import { useRef, useState, type TouchEvent } from 'react';

export const SWIPE_THRESHOLD = 80;
const MAX_OFFSET = 120;
const LONG_PRESS_MS = 500;
const MOVE_TOLERANCE = 10;

interface Options {
  onSwipeRight: () => void;
  onSwipeLeft: () => void;
  onLongPress: () => void;
}

export function useSwipeGesture({ onSwipeRight, onSwipeLeft, onLongPress }: Options) {
  const [offset, setOffset] = useState(0);
  const offsetRef = useRef(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const timer = useRef<number | null>(null);
  const longPressFired = useRef(false);
  const thresholdCrossed = useRef(false);

  const cancelTimer = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
  };

  const reset = () => {
    offsetRef.current = 0;
    setOffset(0);
  };

  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    start.current = { x: t.clientX, y: t.clientY };
    longPressFired.current = false;
    thresholdCrossed.current = false;
    timer.current = window.setTimeout(() => {
      longPressFired.current = true;
      navigator.vibrate?.(15);
      onLongPress();
    }, LONG_PRESS_MS);
  };

  const onTouchMove = (e: TouchEvent) => {
    const s = start.current;
    if (!s) return;
    const t = e.touches[0];
    const dx = t.clientX - s.x;
    const dy = t.clientY - s.y;
    if (Math.abs(dx) > MOVE_TOLERANCE || Math.abs(dy) > MOVE_TOLERANCE) cancelTimer();
    if (longPressFired.current || Math.abs(dy) > Math.abs(dx)) return;

    const next = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, dx));
    if (!thresholdCrossed.current && Math.abs(next) >= SWIPE_THRESHOLD) {
      thresholdCrossed.current = true;
      navigator.vibrate?.(10);
    }
    offsetRef.current = next;
    setOffset(next);
  };

  const onTouchEnd = () => {
    cancelTimer();
    const committed = start.current !== null && !longPressFired.current;
    start.current = null;
    if (committed) {
      if (offsetRef.current >= SWIPE_THRESHOLD) onSwipeRight();
      else if (offsetRef.current <= -SWIPE_THRESHOLD) onSwipeLeft();
    }
    reset();
  };

  const onTouchCancel = () => {
    cancelTimer();
    start.current = null;
    reset();
  };

  return { offset, onTouchStart, onTouchMove, onTouchEnd, onTouchCancel };
}
