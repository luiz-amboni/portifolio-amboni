import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowRight, Check, Move, Pause, Play, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { makeSculpture } from '../studio/sculpture';
import './lab.css';

const shapes = ['Órbita', 'Infinito', 'Nó'];
const turns: Record<string, [number, number]> = {
  ArrowLeft: [-0.28, 0],
  ArrowRight: [0.28, 0],
  ArrowUp: [0, -0.28],
  ArrowDown: [0, 0.28],
};

function Sculpture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const motor = useRef<ReturnType<typeof makeSculpture>>(null);
  const pointer = useRef<{ id: number; x: number; y: number; distance: number }>(null);
  const [live, setLive] = useState(false);
  const [paused, setPaused] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [zoom, setZoom] = useState(false);
  const [shape, setShape] = useState(0);
  const state = useRef({ shape, paused });

  useEffect(() => {
    state.current = { shape, paused };
    motor.current?.change(shape);
    motor.current?.play(!paused);
  }, [shape, paused]);

  useEffect(() => {
    const el = canvas.current;
    if (!el.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' })) return;
    let active = true;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPaused(motion.matches);
    const lost = () => {
      motor.current?.play(false);
      setLive(false);
    };
    const restored = () => {
      if (!motor.current) return;
      motor.current.play(!state.current.paused);
      setLive(true);
    };
    motion.addEventListener('change', update);
    el.addEventListener('webglcontextlost', lost);
    el.addEventListener('webglcontextrestored', restored);
    import('../studio/sculpture')
      .then(({ makeSculpture }) => {
        if (!active) return;
        motor.current = makeSculpture(el, state.current.shape, state.current.paused);
        setLive(true);
      })
      .catch(() => {
        if (active) setLive(false);
      });
    return () => {
      active = false;
      motion.removeEventListener('change', update);
      el.removeEventListener('webglcontextlost', lost);
      el.removeEventListener('webglcontextrestored', restored);
      motor.current?.destroy();
      motor.current = null;
    };
  }, []);

  function pick(index: number) {
    setShape(index);
    setZoom(false);
  }

  return (
    <section className="lab-piece" id="forma" aria-labelledby="lab-shape-title">
      <div className="lab-lead">
        <p className="lab-tag">
          <span>01</span> Geometria em 3D
        </p>
        <h2 id="lab-shape-title">
          Uma curva, <br />
          148 lâminas.
        </h2>
      </div>
      <div className="lab-viewport" data-zoom={zoom} data-live={live}>
        <div className="lab-orbit" aria-hidden="true" />
        <button
          className="lab-object"
          type="button"
          aria-label={
            live
              ? 'Escultura em 3D. Use as setas para girar ou Enter para trocar de forma.'
              : 'Trocar de forma'
          }
          onClick={(e) => {
            if (!live || !e.detail || !pointer.current || pointer.current.distance < 6)
              pick((shape + 1) % shapes.length);
          }}
          onKeyDown={(e) => {
            if (live && turns[e.key]) {
              e.preventDefault();
              motor.current?.turn(...turns[e.key]);
            }
          }}
          onPointerDown={(e) => {
            if (!live || !e.isPrimary || e.button !== 0) return;
            pointer.current = { id: e.pointerId, x: e.clientX, y: e.clientY, distance: 0 };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const p = pointer.current;
            if (!p || p.id !== e.pointerId || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
            const x = e.clientX - p.x,
              y = e.clientY - p.y;
            p.distance += Math.hypot(x, y);
            p.x = e.clientX;
            p.y = e.clientY;
            motor.current?.turn(
              (x * 6) / e.currentTarget.clientWidth,
              (y * 5) / e.currentTarget.clientHeight,
            );
          }}
          onPointerCancel={() => {
            pointer.current = null;
          }}
        >
          {!live && <img src={'/forma-' + shape + '.webp'} alt="" />}
          <canvas ref={canvas} aria-hidden="true" />
        </button>
        <div className="lab-overlay">
          <span aria-live="polite">{shapes[shape]}</span>
          <div>
            <button
              type="button"
              aria-label={zoom ? 'Reduzir escultura' : 'Ampliar escultura'}
              onClick={() => setZoom(!zoom)}
            >
              {zoom ? <ZoomOut /> : <ZoomIn />}
            </button>
            {live && (
              <button
                type="button"
                aria-label={paused ? 'Iniciar rotação' : 'Pausar rotação'}
                onClick={() => setPaused(!paused)}
              >
                {paused ? <Play /> : <Pause />}
              </button>
            )}
          </div>
        </div>
        <span className="lab-instruction">
          {live ? (
            <>
              <Move size={15} /> Arraste para girar
            </>
          ) : (
            'Toque para trocar de forma'
          )}
        </span>
      </div>
      <div className="lab-notes">
        <p>
          Programei cada lâmina para seguir uma curva e girar logo depois da anterior. Troque a forma para ver
          a onda que esse intervalo cria.
        </p>
        <div className="lab-options" role="group" aria-label="Forma da escultura">
          {shapes.map((name, i) => (
            <button type="button" key={name} aria-pressed={i === shape} onClick={() => pick(i)}>
              <img src={'/forma-' + i + '.webp'} alt="" width="72" height="72" />
              {name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

const original = '#0fa6be',
  revised = '#106b81',
  white = '#ffffff';

// WCAG 2.2, relative luminance in linear sRGB. Compare unrounded values.
function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const v = parseInt(hex.slice(start, start + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ColorControl({ label, value, set }: { label: string; value: string; set: (color: string) => void }) {
  return (
    <label className="lab-picker">
      <span>{label}</span>
      <span>
        <i style={{ backgroundColor: value }} />
        {value.toUpperCase()}
      </span>
      <input
        type="color"
        value={value}
        onChange={(e) => set(e.currentTarget.value)}
        aria-label={'Cor do ' + label.toLowerCase()}
      />
    </label>
  );
}

function Contrast() {
  const [bg, setBg] = useState(revised);
  const [ink, setInk] = useState(white);
  const a = luminance(bg),
    b = luminance(ink);
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  const pass = ratio >= 4.5;
  // Keep a borderline failure visually distinct from the passing threshold.
  const formatted = ratio.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: !pass && ratio >= 4.495 ? 5 : 2,
  });

  return (
    <section className="lab-piece" id="contraste" aria-labelledby="lab-contrast-title">
      <div className="lab-lead">
        <p className="lab-tag">
          <span>02</span> Acessibilidade
        </p>
        <h2 id="lab-contrast-title">
          Um azul <br />
          mais legível.
        </h2>
      </div>
      <div className="lab-sample">
        <div className="lab-type" aria-hidden="true" style={{ backgroundColor: bg, color: ink }}>
          Aa
        </div>
        <div className="lab-caption">
          <span className="lab-example" style={{ backgroundColor: bg, color: ink }} aria-hidden="true">
            Salvar alterações <ArrowRight size={18} />
          </span>
          <div className="lab-result" role="status" aria-atomic="true">
            <strong data-length={formatted.length > 5 ? 'long' : undefined}>
              {formatted}
              <span>:1</span>
            </strong>
            <span>
              {pass ? <Check /> : <X />}
              {pass ? 'Atinge o mínimo AA' : 'Abaixo do mínimo AA'}
            </span>
          </div>
        </div>
      </div>
      <div className="lab-notes">
        <p>
          O texto branco era difícil de ler no botão de um CRM. Escureci o azul e incluí um teste de contraste
          na biblioteca{' '}
          <Link to="/projetos#amboni-ui" state={{ openedFromGrid: true }}>
            @amboni/ui
          </Link>
          .
        </p>
        <div className="lab-presets" role="group" aria-label="Comparar as cores do botão">
          {[
            [original, 'Antes'],
            [revised, 'Depois'],
          ].map(([hex, label]) => (
            <button
              type="button"
              key={hex}
              aria-pressed={bg === hex && ink === white}
              onClick={() => {
                setBg(hex);
                setInk(white);
              }}
            >
              <i style={{ backgroundColor: hex }} />
              {label}
            </button>
          ))}
        </div>
        <div className="lab-pickers">
          <ColorControl label="Fundo" value={bg} set={setBg} />
          <ColorControl label="Texto" value={ink} set={setInk} />
        </div>
        <small>
          Para texto comum, o{' '}
          <a href="https://www.w3.org/TR/WCAG22/#contrast-minimum" target="_blank" rel="noopener noreferrer">
            nível AA da WCAG
          </a>{' '}
          exige contraste de pelo menos 4,5:1.
        </small>
      </div>
    </section>
  );
}

export default function LabPage() {
  return (
    <div className="lab-page">
      <div className="shell">
        <div className="lab-head">
          <h1>
            Laboratório<span>.</span>
          </h1>
          <nav aria-label="Experimentos">
            <Link to="/lab#forma">
              Forma <ArrowDownRight size={17} />
            </Link>
            <Link to="/lab#contraste">
              Contraste <ArrowDownRight size={17} />
            </Link>
          </nav>
        </div>
        <Sculpture />
        <Contrast />
      </div>
    </div>
  );
}
