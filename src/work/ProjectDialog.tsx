import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Link2,
  Maximize2,
  MessageCircle,
  X,
  Play,
  Pause,
  RotateCcw,
  ShoppingBag,
  CalendarDays,
  MessagesSquare,
  Store,
  Smartphone,
  FileText,
  ClipboardCheck,
  BellRing,
  Truck,
  CreditCard,
  Type,
  Palette,
  Shirt,
  Ticket,
  ScanLine,
  MapPin,
  Columns2,
  Laptop,
  Box,
  SlidersVertical,
  Headphones,
  ChartNoAxesColumn,
  Bookmark,
  Glasses,
  type LucideIcon,
} from 'lucide-react';
import { useId, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { STATUS_LABEL, type Project, type ProjectStep } from '../data/projects';
import { CONTACT_INFO } from '../constants';
import Artwork from './Artwork';
import './dialog.css';

interface DialogProps {
  project: Project;
  next?: Project;
  onClose: () => void;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="case-section">
      <h3>{title}</h3>
      {children}
    </section>
  );
}

const stepIcons = {
  bag: ShoppingBag,
  calendar: CalendarDays,
  chat: MessagesSquare,
  store: Store,
  phone: Smartphone,
  file: FileText,
  check: ClipboardCheck,
  bell: BellRing,
  truck: Truck,
  card: CreditCard,
  type: Type,
  palette: Palette,
  shirt: Shirt,
  ticket: Ticket,
  scan: ScanLine,
  pin: MapPin,
  compare: Columns2,
  laptop: Laptop,
  box: Box,
  sliders: SlidersVertical,
  music: Headphones,
  chart: ChartNoAxesColumn,
  bookmark: Bookmark,
  glasses: Glasses,
} satisfies Record<ProjectStep['icon'], LucideIcon>;

// Keep the full preview in the zoom gallery, including labeled illustrations.
// A separate miniature illustrates a step when the actual screen is private.
type Example = [title: string, first: string, second: string];
const examples: Record<string, [Example | null, Example | null, Example | null]> = {
  'isafe-techstore': [null, null, ['Carrinho', 'Opções escolhidas', 'Ir ao pagamento']],
  'vear-b2g': [null, ['Conferir a ata', 'Período de validade', 'Notas fiscais'], null],
  'place-lounge': [null, null, ['Na portaria', 'Ler o QR Code', 'Lista de convidados']],
  'dra-laura-folchini': [null, null, ['Mensagem', 'Tratamento escolhido', 'Unidade de preferência']],
  'amboni-ui': [
    null,
    ['Contraste', 'Antes · 2,91 para 1', 'Depois · 6,10 para 1'],
    ['Teste automático', 'Medir o contraste', 'Avisar se estiver baixo'],
  ],
};

function sceneIndex(project: Project, index: number) {
  // The product overview conveys the offer better than a cropped form footer.
  if (project.slug === 'isafe-b2b' && index === 0) return 0;
  return project.steps[index].image ?? (project.slug === 'vear-b2g' && index === 2 ? 1 : 0);
}

function ProjectScene({ project, index, expand }: { project: Project; index: number; expand: () => void }) {
  const { images = [], steps, slug } = project;
  const current = steps[index];
  const example = current.image === undefined && examples[slug]?.[index];
  const image = images[sceneIndex(project, index)];
  const mobile = image?.src.includes('mobile');
  const Icon = stepIcons[current.icon];
  const artwork = (
    <>
      {image && (
        <span className="case-capture" data-paired={mobile} data-inset={!!example}>
          <img key={(mobile ? images[0] : image).src} src={(mobile ? images[0] : image).src} alt="" />
          {mobile && <img className="case-device" src={image.src} alt="" />}
        </span>
      )}
      {example && (
        <span key={index} className="case-example">
          <span className="case-sheet">
            <span className="case-stamp">
              <Icon strokeWidth={1.7} /> Exemplo
            </span>
            <strong>{example[0]}</strong>
            {example.slice(1).map((label, i) => (
              <span className="case-line" key={label}>
                <i data-tone={slug === 'amboni-ui' && index === 1 ? i : undefined} />
                {label}
              </span>
            ))}
          </span>
        </span>
      )}
    </>
  );
  if (!image)
    return (
      <div className="case-scene" aria-hidden="true">
        <Artwork project={project} />
        {artwork}
      </div>
    );
  return (
    <button
      type="button"
      className="case-picture case-scene"
      aria-label={'Ampliar imagem · ' + image.alt + ' · Ver as ' + images.length + ' telas'}
      onClick={expand}
    >
      {artwork}
      <span className="case-expand">
        <Maximize2 size={15} aria-hidden="true" />
        {images.length} telas
      </span>
    </button>
  );
}

const delay = 8500;

interface WalkthroughProps {
  project: Project;
  index: number;
  playing: boolean;
  play: (value: boolean) => void;
  select: (target: number) => void;
}

function Walkthrough({ project, index, playing, play, select }: WalkthroughProps) {
  const { steps } = project;
  const buttons = useRef<HTMLButtonElement[]>([]);
  const id = useId();
  const last = index === steps.length - 1;
  function keyboard(event: React.KeyboardEvent<HTMLButtonElement>, item: number) {
    const target = {
      ArrowLeft: (item + steps.length - 1) % steps.length,
      ArrowRight: (item + 1) % steps.length,
      Home: 0,
      End: steps.length - 1,
    }[event.key];
    if (typeof target !== 'number' || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    event.stopPropagation();
    select(target);
    buttons.current[target]?.focus({ preventScroll: true });
  }
  return (
    <section className="case-walk" aria-labelledby={id} data-index={index}>
      <div className="case-walk-heading">
        <h3 id={id}>{project.status === 'prototipo' ? 'No protótipo' : 'Na prática'}</h3>
        <button
          type="button"
          className="case-play"
          onClick={() => {
            if (!playing && last) select(0);
            play(!playing);
          }}
        >
          {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
          {playing ? 'Pausar' : last ? 'Rever' : 'Assistir'}
        </button>
      </div>
      <div className="case-route" role="group" aria-label="Escolha uma etapa">
        {steps.map(({ icon, label }, i) => {
          const Icon = stepIcons[icon];
          return (
            <button
              key={label}
              type="button"
              aria-pressed={i === index}
              aria-label={'Etapa ' + (i + 1) + ' de ' + steps.length + ' · ' + label}
              ref={(el) => {
                buttons.current[i] = el;
              }}
              data-visited={i < index}
              onKeyDown={(e) => keyboard(e, i)}
              onClick={() => select(i)}
            >
              <span className="case-marker">
                <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
              </span>
              {label}
            </button>
          );
        })}
      </div>
      <div className="case-moment" aria-live="polite" aria-atomic="true">
        {steps.map(({ title, text }, i) => (
          <div key={title} aria-hidden={i !== index}>
            <h4>{title}</h4>
            <p>{text}</p>
          </div>
        ))}
      </div>
      <div className="case-walk-nav">
        <span>
          0{index + 1} / 0{steps.length}
        </span>
        <div className="case-meter" aria-hidden="true">
          {steps.map((s, i) => (
            <span
              key={s.label}
              data-state={i < index ? 'done' : i === index ? (playing ? 'running' : 'current') : 'pending'}
              style={{ animationDuration: delay + 'ms' }}
            />
          ))}
        </div>
        <button type="button" onClick={() => select(last ? 0 : index + 1)}>
          {last ? 'Recomeçar' : 'Avançar'}{' '}
          {last ? <RotateCcw size={17} aria-hidden="true" /> : <ArrowRight size={18} aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}

export default function ProjectDialog({ project, next, onClose }: DialogProps) {
  const { state, search } = useLocation();
  const dialog = useRef<HTMLDialogElement>(null);
  const zoom = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<[number, number] | null>(null);
  const [index, setIndex] = useState<number>(() => {
    const start: unknown = state?.stepIndex;
    return typeof start === 'number' && Number.isInteger(start) && start >= 0 && start < project.steps.length
      ? start
      : 0;
  });
  const [slide, setSlide] = useState(() => sceneIndex(project, index));
  const [playing, setPlaying] = useState(false);
  const { steps } = project;
  function select(target: number) {
    setPlaying(false);
    setIndex(target);
  }
  // A sequence is always user-initiated and stops after its last step.
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (index === steps.length - 1) setPlaying(false);
      else setIndex(index + 1);
    }, delay);
    const suspend = () => {
      if (document.hidden) setPlaying(false);
    };
    document.addEventListener('visibilitychange', suspend);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', suspend);
    };
  }, [index, playing, steps]);
  const walkthrough = (
    <Walkthrough project={project} index={index} select={select} playing={playing} play={setPlaying} />
  );
  const [magnified, setMagnified] = useState(false);
  const images = project.images ?? [];
  const image = images[slide];
  const [copy, setCopy] = useState<'idle' | 'ok' | 'manual'>('idle');
  const permalink = new URL('/projetos#' + project.slug, window.location.origin).href;
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);
  const intro =
    'Olá, Luiz! Vi o projeto “' +
    project.name +
    '” no seu portfólio e queria conversar sobre uma ideia parecida.';
  const whatsapp = CONTACT_INFO.WHATSAPP_LINK + '?text=' + encodeURIComponent(intro);

  async function copyProject() {
    try {
      await navigator.clipboard.writeText(permalink);
      setCopy('ok');
    } catch {
      setCopy('manual');
    }
  }

  useLayoutEffect(() => {
    const modal = dialog.current;
    modal.showModal();
    return () => modal.close();
  }, []);

  function step(direction: number) {
    setPlaying(false);
    setMagnified(false);
    if (images.length > 1) setSlide((i) => (i + direction + images.length) % images.length);
  }

  function keyboard(event: React.KeyboardEvent<HTMLDialogElement>) {
    if (event.target instanceof HTMLInputElement) return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      if (zoom.current?.open) step(direction);
      else select((index + direction + steps.length) % steps.length);
    }
  }

  function onTouchStart(event: React.TouchEvent) {
    const finger = event.touches[0];
    touchStart.current = event.touches.length === 1 && !magnified ? [finger.clientX, finger.clientY] : null;
  }

  function onTouchEnd(event: React.TouchEvent) {
    if (!touchStart.current) return;
    const [x, y] = touchStart.current;
    touchStart.current = null;
    const finger = event.changedTouches[0];
    const dx = finger.clientX - x;
    if (Math.abs(dx) > 44 && Math.abs(dx) > 2 * Math.abs(finger.clientY - y)) {
      const direction = dx < 0 ? 1 : -1;
      if (zoom.current?.open) step(direction);
      else select(Math.max(0, Math.min(steps.length - 1, index + direction)));
    }
  }

  const galleryControls = image && (
    <div className="case-controls">
      <p aria-live="polite" aria-atomic="true">
        <span>
          {slide + 1} / {images.length}
        </span>
        {image.caption ?? image.alt}
      </p>
      {images.length > 1 && (
        <div className="case-buttons">
          <button type="button" aria-label="Imagem anterior" onClick={() => step(-1)}>
            <ArrowLeft />
          </button>
          <button type="button" aria-label="Próxima imagem" onClick={() => step(1)}>
            <ArrowRight />
          </button>
        </div>
      )}
    </div>
  );

  return (
    <dialog
      ref={dialog}
      className="case-modal"
      data-project={project.slug}
      data-lenis-prevent=""
      aria-labelledby="case-title"
      onKeyDown={keyboard}
      onCancel={(event) => {
        if (event.target !== dialog.current) return;
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="case-content">
        <div className="case-toolbar">
          <span>
            {project.status === 'prototipo' ? 'Protótipo · ' : ''}
            {project.category}
          </span>
          <button type="button" aria-label="Fechar projeto" onClick={onClose}>
            Fechar <X size={20} />
          </button>
        </div>
        <div className="case-inner">
          <h2 id="case-title">{project.name}</h2>
          <p className="case-lead">{project.tagline}</p>
          <div className="case-columns">
            <div
              className="case-feature"
              data-index={index}
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
              onTouchCancel={() => {
                touchStart.current = null;
              }}
            >
              <ProjectScene
                project={project}
                index={index}
                expand={() => {
                  setPlaying(false);
                  setSlide(sceneIndex(project, index));
                  zoom.current.showModal();
                }}
              />
              {walkthrough}
            </div>
            <div className="case-visual">
              {image && (
                <dialog
                  className="case-zoom"
                  aria-label="Imagem ampliada"
                  ref={zoom}
                  onClose={() => setMagnified(false)}
                >
                  <button
                    className="case-zoom-close"
                    aria-label="Fechar imagem ampliada"
                    type="button"
                    onClick={() => zoom.current.close()}
                  >
                    <X />
                  </button>
                  <div
                    className="case-viewport"
                    onTouchCancel={() => {
                      touchStart.current = null;
                    }}
                    onTouchStart={onTouchStart}
                    onTouchEnd={onTouchEnd}
                  >
                    <button
                      type="button"
                      aria-label={magnified ? 'Ajustar à tela' : 'Ver em tamanho maior'}
                      aria-pressed={magnified}
                      onClick={() => setMagnified(!magnified)}
                    >
                      <img key={image.src} src={image.src} alt={image.alt} />
                    </button>
                  </div>
                  {galleryControls}
                </dialog>
              )}
              <div className="case-meta">
                <span>{STATUS_LABEL[project.status]}</span>
                <span>{project.period}</span>
              </div>
              {project.links?.map((link) => (
                <a
                  key={link.url}
                  className="case-link"
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ))}
              {project.note && <p className="case-note">{project.note}</p>}
            </div>
            <div className="case-story">
              <Section title="O desafio">
                <p>{project.problem}</p>
              </Section>
              {project.metrics?.length > 0 && (
                <dl className="case-stats">
                  {project.metrics.map((stat) => (
                    <div key={stat.label}>
                      <dt>{stat.label}</dt>
                      <dd>{stat.value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              <Section title={project.question}>
                <p>{project.decision}</p>
              </Section>
              <details className="case-tools">
                <summary>Ferramentas que usei</summary>
                <p>{project.stack.join(' · ')}</p>
              </details>
              <div className="case-actions">
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="pill dark">
                  <MessageCircle size={18} aria-hidden="true" />
                  Conversar no WhatsApp
                </a>
                <button type="button" onClick={copyProject} aria-live="polite">
                  {copy === 'ok' ? <Check size={17} /> : <Link2 size={17} />}
                  {copy === 'ok' ? 'Link copiado' : local ? 'Copiar link local' : 'Copiar link do projeto'}
                </button>
                {copy === 'manual' && (
                  <input
                    aria-label="Link do projeto"
                    readOnly
                    value={permalink}
                    onFocus={(e) => e.currentTarget.select()}
                  />
                )}
              </div>
            </div>
          </div>
          {next && (
            <Link
              className="case-next"
              to={{ pathname: '/projetos', search, hash: next.slug }}
              state={state && { ...state, stepIndex: 0 }}
              replace
            >
              <span>Próximo projeto</span>
              <strong>{next.name}</strong>
              <ArrowRight aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </dialog>
  );
}
