import { useEffect, useRef, useState } from 'react';
import { Rotate3D } from 'lucide-react';
import type { makeSculpture } from '../studio/sculpture';
import './idea-site.css';

const shapes = ['Órbita', 'Infinito', 'Nó'];

export default function IdeaSite({ active }: { active: boolean }) {
  const [choice, setChoice] = useState<number>();
  const [automatic, setAutomatic] = useState(0);
  const shape = choice ?? automatic;
  const [rendered, setRendered] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const motor = useRef<ReturnType<typeof makeSculpture>>(null);
  const current = useRef(shape);

  useEffect(() => {
    current.current = shape;
    motor.current?.change(shape);
  }, [shape]);

  useEffect(() => {
    if (!active || choice !== undefined || automatic) return;
    const tick = window.setTimeout(() => setAutomatic(1), 3380);
    return () => window.clearTimeout(tick);
  }, [active, choice, automatic]);

  // Load the Lab renderer only when this example comes into view. The small still
  // works before the renderer is ready and on devices without WebGL.
  useEffect(() => {
    const element = canvas.current;
    if (!active || !element) return;
    let cancelled = false;
    const fallback = () => setRendered(false);
    element.addEventListener('webglcontextlost', fallback);
    import('../studio/sculpture')
      .then(({ makeSculpture }) => {
        if (
          cancelled ||
          !element.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' })
        )
          return;
        motor.current = makeSculpture(element, current.current, false);
        setRendered(true);
      })
      .catch(() => {
        if (!cancelled) fallback();
      });
    return () => {
      cancelled = true;
      element.removeEventListener('webglcontextlost', fallback);
      motor.current?.destroy();
      motor.current = null;
      setRendered(false);
    };
  }, [active]);

  return (
    <div className="idea-site" data-shape={shape}>
      <div className="idea-art" aria-hidden="true">
        <img hidden={rendered} src={'/forma-' + shape + '.webp'} alt="" loading="lazy" />
        <canvas ref={canvas} style={{ opacity: rendered ? 1 : 0 }} />
      </div>
      <div className="idea-exhibit">
        <small>Galeria digital</small>
        <b>
          Arte em
          <br />
          movimento.
        </b>
        <button
          type="button"
          onClick={() => setChoice((shape + 1) % shapes.length)}
          aria-label={'Trocar forma em 3D. Atual: ' + shapes[shape]}
        >
          Trocar forma <Rotate3D aria-hidden="true" />
        </button>
      </div>
      {choice === undefined && (
        <svg
          className="idea-draft"
          aria-hidden="true"
          viewBox="0 0 560 280"
          preserveAspectRatio="none"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            pathLength="1"
            d="M36 40l90 -2M36 90Q112 87 191 89M36 116l209 -2M36 140l174 1M36 190Q110 186 198 190L197 232Q98 230 36 234Z M60 211h82m16 0h19l-8 -8m8 8l-9 8"
          />
          <path
            pathLength="1"
            d="M305 182 C216 58 358 28 394 84 C478 -50 561 140 494 191 C472 207 439 229 396 218 C355 269 288 222 305 182 Z M359 152C316 72 394 152 418 109C456 72 460 172 412 168Q372 179 359 152Z"
          />
          <path
            pathLength="1"
            d="M301 178Q265 23 394 84 Q451 40 455 116 M307 191Q385 178 373 161 M341 151Q361 209 400 216M344 125L303 69 M382 131L335 57 M461 132L496 61M450 149L509 115M444 164L496 183 M368 169L338 235 M426 171L441 214"
          />
        </svg>
      )}
    </div>
  );
}
