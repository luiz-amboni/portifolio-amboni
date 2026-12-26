import {
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type CSSProperties,
  type PointerEvent,
} from 'react';
import { ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { projectBySlug } from '../data/projects';
import { OpeningContext, reduce } from './useOpening';
import { NotebookBase } from '../services/Notebook';
import LightField from './LightField';
import './reel.css';

// Slug, first screen, second screen, lighting, public description.
const features: [string, number, number, string, string][] = [
  ['isafe-crm', 0, 1, '#48c5ee', 'A equipe vê quem respondeu no WhatsApp e quem precisa de retorno.'],
  ['guto-imoveis', 0, 3, '#ff9142', 'Da busca pelo imóvel à simulação das parcelas.'],
  ['influ-gym', 0, 1, '#ff4647', 'Quem indica um aluno acompanha a matrícula e a comissão.'],
  ['crm-juridico', 0, 2, '#9e88ff', 'O escritório confere os prazos e os dias que entraram no cálculo.'],
  ['place-lounge', 0, 2, '#4ce596', 'Da agenda da casa à escolha do ingresso.'],
  ['isafe-checkout', 1, 2, '#5ea9ff', 'O cliente compara entregas e escolhe entre Pix e cartão.'],
  ['marketpulse-br', 0, 1, '#5789ff', 'Um painel para comparar a procura e a concorrência entre produtos.'],
];
const scenes = features.map(([slug, first, second, light, copy]) => {
  const { images, name } = projectBySlug(slug)!;
  return {
    slug,
    name,
    shot: images![first],
    detail: images![second],
    phone: images!.find((image) => image.src.includes('mobile')),
    light,
    copy,
  };
});
const n = scenes.length;
const indexOfScene = (k: number) => ((k % n) + n) % n;
const distance = (i: number, active: number) =>
  indexOfScene(i - active + Math.floor(n / 2)) - Math.floor(n / 2);
let returning: { key: string; index: number } | undefined;
const flow = 6900;

export default function Showreel({ children }: { children: ReactNode }) {
  const { key } = useLocation();
  const [index, setIndex] = useState(() => (returning?.key === key ? returning.index : 0));
  const [visible, setVisible] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const entry = useRef<HTMLAnchorElement>(null);
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const dragged = useRef(false);
  const [direction, setDirection] = useState(0);
  const current = scenes[index];
  const opening = useContext(OpeningContext);
  const playing = !opening && visible;
  useEffect(() => {
    let inFrame = false;
    const check = () => setVisible(inFrame && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inFrame = entry.isIntersecting;
      check();
    });
    observer.observe(rail.current!);
    document.addEventListener('visibilitychange', check);
    if (returning?.key === key) {
      entry.current?.focus({ preventScroll: true });
      returning = undefined;
    }
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', check);
    };
  }, [key]);
  // Web Animations provides one clock for the progress cue and slide change.
  // Only the intro, an offscreen reel or a hidden tab should suspend the clock.
  const timer = useRef<Animation | undefined>(undefined);
  const progress = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const node = progress.current!;
    // Reset only the incoming shot. The outgoing scene holds its last frame under the wipe.
    const detail = rail.current?.querySelector('.case-feed[data-live=true] img+img');
    detail?.getAnimations().forEach((effect) => {
      effect.currentTime = 0;
    });
    const anim = node.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], {
      duration: flow,
      fill: 'both',
    });
    anim.pause();
    timer.current = anim;
    anim.onfinish = () => {
      setDirection(1);
      setIndex((i) => indexOfScene(i + 1));
    };
    return () => {
      anim.onfinish = null;
      anim.cancel();
    };
  }, [index]);
  useLayoutEffect(() => {
    if (playing) timer.current?.play();
    else timer.current?.pause();
  }, [playing, index]);
  const seek = (d: number) => {
    if (!d) return;
    setDirection(Math.sign(d));
    setIndex((i) => indexOfScene(i + d));
  };
  const link = {
    to: '/projetos#' + current.slug,
    state: { openedFromGrid: true },
    onClick: () => {
      returning = { key, index };
    },
  };
  const stopDrag = (e: PointerEvent, commit: boolean) => {
    if (drag.current?.id !== e.pointerId) return;
    const dx = e.clientX - drag.current.x,
      dy = e.clientY - drag.current.y;
    drag.current = null;
    rail.current?.style.removeProperty('--drag');
    if (commit && Math.abs(dx) > 34 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      dragged.current = true;
      seek(dx > 0 ? -1 : 1);
    }
  };
  return (
    <div
      className="projection"
      data-playing={playing}
      data-intro={opening}
      data-dir={direction}
      style={{ '--scene-time': flow + 'ms', '--light': current.light } as CSSProperties}
      role="region"
      aria-roledescription="carrossel"
      aria-label="Sistemas e sites de Luiz Amboni"
      onKeyDown={(e) => {
        if (
          !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key) ||
          e.metaKey ||
          e.ctrlKey ||
          e.altKey ||
          e.shiftKey
        )
          return;
        e.preventDefault();
        seek(
          e.key === 'Home'
            ? distance(0, index)
            : e.key === 'End'
              ? distance(n - 1, index)
              : e.key === 'ArrowRight'
                ? 1
                : -1,
        );
      }}
    >
      <div className="cinema-stack">
        <div className="studio-lights">
          <LightField />
        </div>
        <div
          className="cinema-rail"
          ref={rail}
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return;
            dragged.current = false;
            (e.target as Element).setPointerCapture(e.pointerId);
            drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
          }}
          onPointerMove={(e) => {
            if (drag.current?.id !== e.pointerId) {
              if (e.pointerType === 'mouse' && playing && !matchMedia(reduce).matches) {
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty(
                  '--turn',
                  ((e.clientX / rect.width - 0.5) * 12).toFixed(2) + 'deg',
                );
                e.currentTarget.style.setProperty(
                  '--lift',
                  ((0.5 - (e.clientY - rect.top) / rect.height) * 8).toFixed(2) + 'deg',
                );
              }
              return;
            }
            const dx = e.clientX - drag.current.x;
            if (Math.abs(dx) > 6) {
              dragged.current = true;
              if (!matchMedia(reduce).matches)
                rail.current?.style.setProperty('--drag', Math.max(-130, Math.min(130, dx * 0.7)) + 'px');
            }
          }}
          onPointerLeave={(e) => {
            e.currentTarget.style.removeProperty('--turn');
            e.currentTarget.style.removeProperty('--lift');
          }}
          onPointerUp={(e) => stopDrag(e, true)}
          onPointerCancel={(e) => stopDrag(e, false)}
          onLostPointerCapture={(e) => stopDrag(e, false)}
          onClickCapture={(e) => {
            if (dragged.current && e.detail) {
              e.preventDefault();
              e.stopPropagation();
            }
            dragged.current = false;
          }}
        >
          <div className="cinema-orbit" aria-hidden="true">
            <div className="screen-rig" data-paired={!!current.phone}>
              <div className="casebook">
                <div className="case-mechanism">
                  <NotebookBase />
                  <div className="case-pivot">
                    <div className="case-back">
                      <img alt="" src="/marca.svg" width="52" height="38" />
                      <i className="case-sheen" />
                    </div>
                    <div className="case-lid">
                      <div className="case-panel">
                        {scenes.map(({ slug, shot, detail }, i) => (
                          <div className="case-feed" key={slug} data-live={i === index}>
                            <img
                              src={shot.src}
                              alt=""
                              draggable={false}
                              decoding={i === index ? 'auto' : 'async'}
                              fetchPriority={i === 0 ? 'high' : 'low'}
                            />
                            {(!opening || i === index) && (
                              <img
                                src={detail.src}
                                decoding="async"
                                alt=""
                                draggable={false}
                                fetchPriority="low"
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {current.phone && (
                <div className="case-phone" key={current.slug}>
                  <img alt="" src={current.phone.src} draggable={false} />
                </div>
              )}
            </div>
          </div>
          <Link
            ref={entry}
            className="feature-open"
            draggable={false}
            {...link}
            aria-haspopup="dialog"
            aria-label={'Conhecer o projeto ' + current.name}
          />
          {([-1, 1] as const).map((d) => (
            <button
              type="button"
              className="film-step"
              key={d}
              data-step={d}
              onClick={() => seek(d)}
              aria-label={(d < 0 ? 'Anterior, ' : 'Próximo, ') + scenes[indexOfScene(index + d)].name}
            >
              <span>{d < 0 ? <ArrowLeft /> : <ArrowRight />}</span>
            </button>
          ))}
        </div>
        <div className="feature-note" aria-live="off">
          <h2 className="feature-name">
            <Link {...link} aria-haspopup="dialog" aria-label={'Ver projeto ' + current.name}>
              <span key={current.slug}>{current.name}</span>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          </h2>
          <p key={index}>{current.copy}</p>
        </div>
      </div>
      <div className="projection-desk shell">
        {children}
        <div className="film-teeth" role="group" aria-label="Escolher projeto">
          {scenes.map((item, i) => (
            <button
              key={item.slug}
              type="button"
              aria-label={'Mostrar ' + item.name}
              aria-pressed={index === i}
              title={item.name}
              onClick={() => seek(distance(i, index))}
            >
              <img src={item.shot.src} alt="" draggable={false} fetchPriority="low" />
              <span className="film-tooth">{index === i && <span ref={progress} />}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
