import { memo, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import './notebook.css';

const keyboard = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.7],
  [1.6, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.1],
  [1.8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.9],
  [2.3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.4],
  [1, 1, 1, 1.3, 5.1, 1.3, 1, 1, 1, 1],
];

export const NotebookBase = memo(function NotebookBase() {
  return (
    <div className="sd-chassis">
      <div className="sd-deck">
        <div className="sd-keyboard">
          {keyboard.map((row, y) => (
            <div key={y}>
              {row.map((key, x) => (
                <i key={x} style={{ flex: key }} />
              ))}
            </div>
          ))}
        </div>
        <div className="sd-pad" />
      </div>
      <div className="sd-edge sd-front" />
      <div className="sd-edge sd-back" />
      <div className="sd-edge sd-left" />
      <div className="sd-edge sd-right" />
    </div>
  );
});

const Wallpaper = memo(function Wallpaper() {
  return (
    <div className="sd-display">
      <svg viewBox="0 0 320 200" preserveAspectRatio="none" fill="none">
        {Array.from({ length: 34 }, (_, i) => (
          <path
            key={i}
            d={`M-30 ${13 + i * 6} Q75 ${330 - i * 6},166 ${82 + i * 2} T370 ${28 + i * 7}`}
            stroke="currentColor"
            strokeWidth={i * 0.039 + 0.34}
          />
        ))}
      </svg>
      <img src="/marca.svg" alt="" draggable={false} />
    </div>
  );
});

// A fixed hinge between two physical planes. Direct manipulation controls the
// yaw, and a small tilt at the sides keeps the keyboard in view as it turns.
export function Notebook({
  name,
  yaw,
  setYaw,
  flip,
}: {
  name: string;
  yaw: number;
  setYaw: (angle: number) => void;
  flip: () => void;
}) {
  const drag = useRef<{ x: number; yaw: number; id: number } | null>(null);
  const [dragging, setDragging] = useState(false);
  const angle = (yaw * Math.PI) / 180;
  const axis = Math.cos(angle);
  function move(e: PointerEvent<HTMLDivElement>) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    if (drag.current?.id === e.pointerId) {
      const dx = e.clientX - drag.current.x;
      if (Math.abs(dx) > 4 || dragging) {
        setDragging(true);
        setYaw(drag.current.yaw + (dx * 300) / rect.width);
      }
    } else if (e.pointerType === 'mouse') {
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty('--sd-x', String(x));
      el.style.setProperty('--sd-y', String(y));
    }
  }
  return (
    <div
      className="sd-orbit"
      data-drag={dragging}
      style={
        {
          '--sd-yaw': yaw + 'deg',
          '--sd-pitch': -14 - 2 * axis + 'deg',
          '--sd-height': 4.13 + 0.35 * axis + 'em',
          '--sd-scale': 0.905 - 0.075 * axis,
          '--sd-axis': 1.3 - 1.3 * axis + 'em',
          '--sd-hinge': 7 + 6 * axis + 'deg',
          '--sd-light': 45 + 35 * Math.sin(angle) + '%',
        } as CSSProperties
      }
      onPointerDown={(e) => {
        if (!e.isPrimary || e.button !== 0) return;
        e.currentTarget.dataset.touched = '';
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { x: e.clientX, yaw, id: e.pointerId };
      }}
      onPointerMove={move}
      onPointerUp={(e) => {
        if (drag.current?.id === e.pointerId && !dragging) flip();
      }}
      onLostPointerCapture={(e) => {
        if (drag.current?.id !== e.pointerId) return;
        drag.current = null;
        setDragging(false);
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty('--sd-x');
        e.currentTarget.style.removeProperty('--sd-y');
      }}
    >
      <div className="sd-device">
        <NotebookBase />
        <div className="sd-hinge">
          <div className="sd-glass">
            <Wallpaper />
          </div>
          <div className="sd-metal">
            <span key={name}>{name.trim()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
