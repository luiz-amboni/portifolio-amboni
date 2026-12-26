import { useState, type KeyboardEvent } from 'react';
import {
  Box,
  ChartNoAxesCombined,
  CheckCheck,
  LockKeyhole,
  ScanText,
  ShieldCheck,
  ShoppingBag,
  UserRound,
  Workflow,
} from 'lucide-react';
import { useStoryboard } from './useStoryboard';
import { useSwipe } from './useSwipe';
import IdeaSite from './IdeaSite';
import IdeaShop from './IdeaShop';
import IdeaReader from './IdeaReader';
import IdeaProtection from './IdeaProtection';
import { Sales, Reminders } from './IdeaTools';
import './idea.css';

const examples = [
  {
    label: 'Sites e 3D',
    title: 'Design de sites',
    prompt: 'Quero um site com animações 3D.',
    Icon: Box,
    Scene: IdeaSite,
  },
  {
    label: 'Sistemas',
    title: 'Painel de vendas',
    prompt: 'Quero acompanhar minhas vendas.',
    Icon: ChartNoAxesCombined,
    Scene: Sales,
  },
  {
    label: 'Lojas',
    title: 'Loja virtual',
    prompt: 'Quero vender pela internet.',
    Icon: ShoppingBag,
    Scene: IdeaShop,
  },
  {
    label: 'Automações',
    title: 'Agenda integrada',
    prompt: 'Quero enviar lembretes automáticos.',
    Icon: Workflow,
    Scene: Reminders,
  },
  {
    label: 'Leitura com IA',
    title: 'Leitura de documentos',
    prompt: 'Quero extrair dados de recibos.',
    Icon: ScanText,
    Scene: IdeaReader,
  },
  {
    label: 'Segurança',
    title: 'Controle de acesso',
    prompt: 'Quero controlar quem vê os dados.',
    Icon: ShieldCheck,
    Scene: IdeaProtection,
  },
];

export default function IdeaDemo() {
  // Don't replace a control while someone is using it with the keyboard.
  const [editing, setEditing] = useState(false);
  const { stage, meter, step, playing, seek } = useStoryboard(examples.length, 6500, true, editing);
  const { prompt, title, Scene } = examples[step];
  const wrap = (i: number) => (i + examples.length) % examples.length;
  const swipe = useSwipe((delta) => seek(wrap(step + delta)));

  function move(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: examples.length - 1 }[e.key];
    if (typeof next !== 'number') return;
    e.preventDefault();
    const target = wrap(next);
    e.currentTarget.parentElement?.querySelectorAll('button')[target].focus();
    seek(target);
  }

  return (
    <div
      ref={stage}
      className="idea"
      role="group"
      aria-label="Da ideia à solução. Seis exemplos interativos com dados fictícios."
      data-running={playing || editing}
    >
      <div className="idea-message">
        <span>
          <UserRound aria-hidden="true" />
        </span>
        <div id="idea-request">
          <small>
            Ideia {String(step + 1).padStart(2, '0')} de {String(examples.length).padStart(2, '0')}
          </small>
          <strong key={step}>
            {prompt}
            <CheckCheck aria-hidden="true" />
          </strong>
        </div>
        <svg
          className="idea-arrow"
          viewBox="0 0 83 66"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path pathLength="1" d="M6 6C55 -2 83 22 65 60L58 41M65 60L79 48" />
        </svg>
      </div>

      <div
        id="idea-example"
        role="group"
        aria-labelledby="idea-request idea-title"
        className="idea-window"
        {...swipe}
        onFocusCapture={(e) => {
          if (e.target.matches(':focus-visible')) setEditing(true);
        }}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setEditing(false);
        }}
        onClick={() => seek(step)}
      >
        <div className="idea-bar">
          <i />
          <i />
          <i />
          <span id="idea-title">
            <LockKeyhole aria-hidden="true" />
            {title}
          </span>
          <strong>Simulação</strong>
        </div>
        <div className="idea-screen" key={step}>
          <Scene active={playing} />
        </div>
      </div>

      <div className="idea-options" role="group" aria-label="Escolha uma ideia">
        {examples.map(({ label, Icon }, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={i === step}
            aria-controls="idea-example"
            onClick={() => seek(i)}
            onKeyDown={(e) => move(e, i)}
          >
            {i === step && <span aria-hidden="true" ref={meter} />}
            <Icon aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
