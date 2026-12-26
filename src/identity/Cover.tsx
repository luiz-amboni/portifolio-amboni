import { useEffect, useRef, useState, type PointerEvent } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Globe2,
  Github,
  Linkedin,
  RotateCw,
  Download,
  ShieldCheck,
  X,
} from 'lucide-react';
import { reduce } from './useOpening';
import { Link, useLocation } from 'react-router-dom';
import { projects } from '../data/projects';
import Showreel from './Showreel';
import IdeaDemo from './IdeaDemo';
import { CONTACT_INFO as me } from '../constants';
import './cover.css';

const localTime = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Sao_Paulo',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});
function LocalClock() {
  const [stamp, setStamp] = useState(() => localTime.format(new Date()));
  useEffect(() => {
    const timer = setInterval(() => setStamp(localTime.format(new Date())), 1000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="zone">
      <Globe2 size={17} strokeWidth={1.4} />
      Criciúma, SC <time>{stamp}</time>
    </span>
  );
}
function Stroke() {
  return (
    <svg
      className="autograph"
      viewBox="0 0 251 100"
      stroke="currentColor"
      fill="none"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        pathLength={1}
        d="M12 59C38 58 88 10 74 9 65 8 22 79 27 81 33 84 104 45 100 39 98 35 75 59 77 63 80 69 107 43 103 47 83 70 113 55 121 45 105 64 116 61 124 54 129 50 132 47 135 46 142 44 130 59 136 54Q155 37 148 50C131 81 180 14 189 9Q190 7 189 13C181 39 167 74 168 79M140 58Q149 48 181 41M178 63C185 46 192 35 189 45 185 59 201 39 200 48 199 54 206 44 210 44 212 44 203 58 224 46"
      />
      <path pathLength={1} d="M72 80C115 63 189 62 239 62M122 39l2-3m93 2 2-3" />
    </svg>
  );
}

const vCard =
  'data:text/vcard;charset=utf-8,' +
  encodeURIComponent(
    [
      'BEGIN:VCARD',
      'VERSION:3.0',
      'N:Amboni;Luiz;Otávio;;',
      'FN:' + me.NAME,
      'TITLE:' + me.ROLE,
      'EMAIL;TYPE=INTERNET:' + me.EMAIL,
      'URL:' + me.SITE,
      'END:VCARD',
      '',
    ].join('\r\n'),
  );

function Engraving() {
  return (
    <svg
      className="engraving"
      aria-hidden="true"
      viewBox="0 0 540 310"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="foil" gradientUnits="userSpaceOnUse" x1="195" y1="300" x2="535" y2="4">
          <stop stopColor="#4a4c48" />
          <stop offset=".27" stopColor="#c6d19c" />
          <stop offset=".48" stopColor="#565d48" />
          <stop offset=".75" stopColor="#dcff6c" />
          <stop offset="1" stopColor="#7a902e" />
        </linearGradient>
      </defs>
      <g stroke="url(#foil)" strokeWidth="1.05">
        {Array.from({ length: 66 }, (_, i) => {
          const t = i / 65;
          return (
            <path
              key={i}
              d={`M${90 + 260 * t} 350 C${336 + 110 * t} ${263 - 395 * t} ${403 - 125 * t} ${10 + 276 * t} ${532 + 260 * t} -45`}
            />
          );
        })}
      </g>
    </svg>
  );
}
function VisitingCard({ photo }: { photo: boolean }) {
  const [back, setBack] = useState(false);
  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || matchMedia(reduce).matches) return;
    const el = e.currentTarget,
      rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5,
      y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--tip', -y * 15 + 'deg');
    el.style.setProperty('--tilt', x * 20 + 'deg');
    el.style.setProperty('--glint', (x + 0.5) * 100 + '%');
  };
  return (
    <div
      className="business"
      data-flip={back}
      onPointerMove={tilt}
      onPointerLeave={(e) => {
        for (const key of ['--tip', '--tilt', '--glint']) e.currentTarget.style.removeProperty(key);
      }}
    >
      <button
        type="button"
        className="business-turn"
        onClick={() => setBack(!back)}
        aria-controls="luiz-contact"
        aria-expanded={back}
      >
        <RotateCw size={16} />
        {back ? 'Voltar à frente' : 'Virar cartão'}
      </button>
      <div className="business-stage">
        <div className="business-rotor">
          <div className="business-front" aria-hidden="true">
            <span className="imprint">
              <img alt="" src="/marca.svg" />
              amboni
            </span>
            {photo ? (
              <div className="photo-print">
                <img src="/identity/luiz-original.webp" alt="" />
              </div>
            ) : (
              <Engraving />
            )}
            <Stroke />
          </div>
          <div id="luiz-contact" className="business-back" inert={!back}>
            <div>
              <b>Luiz Amboni</b>
              <img src="/marca.svg" alt="" />
            </div>
            <a href={'mailto:' + me.EMAIL}>
              {me.EMAIL} <ArrowUpRight />
            </a>
            <a download="Luiz-Amboni.vcf" href={vCard}>
              Salvar contato <Download />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
export default function Cover({ onStartProject }: { onStartProject: () => void }) {
  const card = useRef<HTMLDialogElement>(null);
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const photo = params.get('capa') === 'foto';
  params.set('servico', 'seguranca');
  return (
    <section className="cover" data-photo={photo} aria-labelledby="author" id="inicio">
      <Showreel>
        <Link
          className="author-credit"
          to={photo ? '/?capa=foto#luiz' : '/#luiz'}
          aria-label="Conheça Luiz Amboni"
        >
          <Stroke /> Luiz Amboni <ArrowDown size={16} />
        </Link>
        <Link to="/projetos" className="archive-link">
          Ver {projects.length} projetos <ArrowUpRight size={17} />
        </Link>
      </Showreel>

      <div className="personal" id="luiz">
        <div className="shell cover-wrap" data-reveal>
          <IdeaDemo />
          <div className="cover-main">
            <div className="cover-role">Programador e designer de produto</div>
            <h1 id="author">
              Luiz Amboni<span>.</span>
            </h1>
            <p className="cover-invite">
              Pode começar com um{' '}
              <span>
                rascunho.
                <svg viewBox="0 0 142 13" fill="none" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    d="M3 10Q39 1 137 3Q85 6 67 10"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                    pathLength={1}
                  />
                </svg>
              </span>
            </p>
            <p>
              Você me conta o que precisa. Eu desenho as telas, programo e coloco seu site, loja ou sistema no
              ar. Também integro ferramentas e automatizo tarefas com IA.
            </p>
            <Link className="cover-security" to={'/?' + params.toString() + '#servicos'}>
              <ShieldCheck aria-hidden="true" /> Segurança digital básica e avançada{' '}
              <ArrowDown aria-hidden="true" />
            </Link>
            <div className="cover-action">
              <button type="button" aria-haspopup="dialog" onClick={onStartProject}>
                Contar minha ideia <ArrowUpRight aria-hidden="true" size={18} />
              </button>
              <Link to="/curriculo">
                Currículo <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
            </div>
            <div className="cover-profiles">
              <button
                className="my-card"
                type="button"
                aria-haspopup="dialog"
                onClick={() => card.current?.showModal()}
              >
                <span>
                  <img src={photo ? '/identity/luiz-original.webp' : '/marca.svg'} alt="" />
                </span>
                Meu cartão
              </button>
              <LocalClock />
              <a href={me.GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={19} />
              </a>
              <a href={me.LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={19} />
              </a>
            </div>
          </div>
        </div>
        <dialog
          ref={card}
          className="contact-card"
          aria-label="Cartão de visita de Luiz Amboni"
          onClick={(e) => {
            if (e.target === card.current) card.current?.close();
          }}
        >
          <button
            type="button"
            className="card-close"
            aria-label="Fechar cartão"
            onClick={() => card.current?.close()}
          >
            <X />
          </button>
          <VisitingCard photo={photo} />
        </dialog>
      </div>
    </section>
  );
}
