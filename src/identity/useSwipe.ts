import { useRef, type PointerEvent } from 'react';

// Let the browser own vertical scrolling and pinch zoom. Horizontal drags only
// change the selection on release, so a swipe never follows a nested link.
export function useSwipe(move: (direction: 1 | -1) => void) {
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const moved = useRef(false);
  return {
    onPointerDown(e: PointerEvent<HTMLElement>) {
      moved.current = false;
      start.current =
        e.isPrimary && e.pointerType !== 'mouse' ? { x: e.clientX, y: e.clientY, id: e.pointerId } : null;
    },
    onPointerUp(e: PointerEvent<HTMLElement>) {
      const origin = start.current;
      start.current = null;
      if (origin?.id !== e.pointerId) return;
      const dx = e.clientX - origin.x,
        dy = e.clientY - origin.y;
      if (Math.abs(dx) < 38 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
      moved.current = true;
      move(dx < 0 ? 1 : -1);
    },
    onPointerCancel() {
      start.current = null;
    },
    onClickCapture(e: React.MouseEvent<HTMLElement>) {
      if (moved.current && e.detail) {
        e.preventDefault();
        e.stopPropagation();
      }
      moved.current = false;
    },
  };
}
