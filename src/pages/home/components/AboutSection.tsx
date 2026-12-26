import { type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { ArrowUpRight, Play, Pause, RotateCcw } from 'lucide-react';
import { useStoryboard } from '../../../identity/useStoryboard';
import { Link } from 'react-router-dom';
import { useSwipe } from '../../../identity/useSwipe';
import './journey.css';

function DataTrail() {
  return (
    <svg viewBox="0 0 640 360" className="journey-drawing">
      <g stroke="#242a20" strokeWidth="2" fill="none">
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M157 ${140 + 26 * i}h70c45 0 42 -62 89 -62h144`} />
        ))}
        <path
          className="journey-signal"
          stroke="#597710"
          strokeWidth="8"
          d="M157 192h70c45 0 42 -62 89 -62h144"
        />
      </g>
      <g className="journey-base" stroke="#101514" strokeWidth="2">
        {[2, 1, 0].map((i) => (
          <g key={i} transform={`translate(0 ${i * 62})`}>
            <path d="M45 98v48c0 46 154 46 154 0V98" fill="url(#journey-steel)" />
            <ellipse cx="122" cy="98" rx="77" ry="31" fill="#fff" />
            <ellipse cx="122" cy="98" rx="61" ry="22" fill="#d6fa50" />
            <circle cx="73" cy="145" r="4" fill="#d6fa50" />
            <path d="m89 149 19 3" strokeWidth="4" />
          </g>
        ))}
      </g>
      <g className="journey-float">
        <g transform="matrix(1 -.125 0 1 375 87)">
          <rect width="225" height="228" rx="12" fill="#111311" />
          <rect
            x="7"
            y="-5"
            width="225"
            height="228"
            rx="12"
            fill="#202420"
            stroke="#111311"
            strokeWidth="2"
          />
          <path d="M8 36h223" stroke="#616459" />
          <path d="M27 16h40" stroke="#d6fa50" strokeDasharray="1 13" strokeLinecap="round" strokeWidth="6" />
          <text x="24" y="72" fill="#f8f8f6" fontSize="18">
            Monitoramento
          </text>
          <g fill="none" stroke="#454b40">
            {[94, 118, 142, 166, 190].map((y) => (
              <path key={y} d={`M25 ${y}h187`} />
            ))}
            <path
              d="M25 160h25l9 -39 9 60 15 -36 13 9h36l12 -53 17 72 11 -25h40"
              className="journey-trace"
              stroke="#d6fa50"
              strokeWidth="3"
              pathLength="1"
            />
          </g>
        </g>
      </g>
      <g className="journey-pointer">
        <path d="m315 165 49 55" stroke="#101413" strokeWidth="20" strokeLinecap="round" />
        <circle cx="281" cy="129" r="55" fill="#e6f6b388" stroke="#111" strokeWidth="9" />
        <path d="M242 125q1 -28 34 -34" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>
      <defs>
        <linearGradient id="journey-steel">
          <stop stopColor="#8b9382" />
          <stop offset=".3" stopColor="#fff" />
          <stop offset=".72" stopColor="#d6d8ce" />
          <stop offset="1" stopColor="#a5aa9c" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function WebInterface() {
  return (
    <svg viewBox="0 0 640 360" className="journey-drawing">
      <g className="journey-base">
        <g transform="matrix(1 -.09 0 1 37 75)">
          <rect width="400" height="242" rx="11" fill="#111411" />
          <rect
            x="5"
            y="-4"
            width="400"
            height="242"
            rx="11"
            stroke="#101210"
            strokeWidth="2"
            fill="#1e241d"
          />
          <path d="M6 35h398M54 36v201" stroke="#4e544b" />
          <path d="M25 16h42" stroke="#d6fa50" strokeDasharray="1 14" strokeLinecap="round" strokeWidth="7" />
          <g fontFamily="var(--mono)" fontSize="20">
            {['<form>', '<input />', '<button>', 'Enviar', '</button>', '</form>'].map((line, i) => (
              <g key={line} transform={`translate(0 ${68 + i * 29})`}>
                <text x="23" fill="#8d968a">
                  {i + 1}
                </text>
                <text x={[73, 95, 95, 120, 95, 73][i]} fill={i === 3 ? '#fff' : '#d6fa50'}>
                  {line}
                </text>
              </g>
            ))}
          </g>
        </g>
      </g>
      <g className="journey-float">
        <g transform="matrix(1 .11 0 1 276 78)">
          <rect width="319" height="219" rx="11" fill="#101210" />
          <rect x="7" y="-5" width="319" height="219" rx="11" stroke="#101210" strokeWidth="2" fill="white" />
          <path d="M8 31h317" stroke="#111" />
          <path d="M27 12h42" stroke="#101210" strokeDasharray="1 13" strokeLinecap="round" strokeWidth="6" />
          <text x="34" y="73" fontSize="23">
            Nome
          </text>
          <rect x="34" y="87" width="265" height="39" rx="5" fill="#f2f3ef" stroke="#7d8478" />
          <path d="M49 96v20" stroke="#121510" strokeWidth="2" />
          <rect
            x="34"
            y="144"
            width="265"
            height="46"
            rx="5"
            fill="#d6fa50"
            stroke="#101210"
            strokeWidth="2"
          />
          <text x="166" y="175" textAnchor="middle" fontSize="22">
            Enviar
          </text>
        </g>
      </g>
      <path
        className="journey-pointer"
        d="m515 273 55 23 -23 6 15 28 -15 7 -14 -30 -15 17z"
        stroke="white"
        strokeWidth="3"
        fill="#121412"
      />
    </svg>
  );
}

function Prototype() {
  return (
    <svg viewBox="0 0 640 360" className="journey-drawing">
      <g className="journey-base">
        <g transform="translate(82 67) rotate(-8 88 130)">
          <rect width="171" height="259" rx="11" fill="#fcfcfb" stroke="#121512" strokeWidth="2" />
          <g fill="none" stroke="#81857a" strokeWidth="1.5">
            <rect x="15" y="17" width="141" height="103" rx="3" />
            <path d="m15 17 141 103m0 -103L15 120" />
            <path d="M16 140h121M16 159h82M16 175h96" strokeWidth="5" />
            <rect x="16" y="201" width="139" height="38" rx="5" strokeDasharray="5 4" />
          </g>
          <text x="85" y="227" fill="#41453d" textAnchor="middle" fontSize="20">
            Escolher
          </text>
        </g>
      </g>
      <g className="journey-float">
        <g transform="translate(374 37) rotate(7 94 140)">
          <rect width="185" height="276" rx="13" fill="#121412" />
          <rect x="7" y="-5" width="185" height="276" rx="13" fill="white" stroke="#121412" strokeWidth="2" />
          <rect x="21" y="10" width="157" height="127" rx="6" fill="#222820" />
          <g stroke="#d6fa50" strokeWidth="2" fill="none">
            <ellipse cx="99" cy="86" rx="39" ry="10" />
            <path d="M60 86v17a39 10 0 0 0 78 0V86M98 27 60 86a39 10 0 0 0 78 0Z" fill="#d6fa50" />
            <path d="M98 27 85 93M98 27l19 65" stroke="#455219" />
          </g>
          <text x="24" y="169" fill="#151815" fontSize="23">
            Modelo
          </text>
          <path d="M25 188h89" stroke="#b7beb2" strokeWidth="7" />
          <rect x="21" y="208" width="157" height="45" rx="4" fill="#d6fa50" />
          <text x="100" y="238" fill="#171917" textAnchor="middle" fontSize="21">
            Escolher
          </text>
        </g>
      </g>
      <path
        className="journey-trace"
        d="M252 269C333 270 279 164 371 164"
        pathLength="1"
        stroke="#506717"
        strokeWidth="3"
        fill="none"
      />
      <circle cx="252" cy="269" r="7" fill="#d6fa50" stroke="#151812" strokeWidth="2" />
      <path d="m357 153 15 11 -15 10" stroke="#506717" strokeWidth="3" fill="none" />
      <path
        className="journey-pointer"
        d="m510 279 53 27 -23 5 15 28 -15 7 -14 -30 -15 17z"
        stroke="white"
        strokeWidth="3"
        fill="#121412"
      />
    </svg>
  );
}

function Store() {
  return (
    <>
      <img
        className="journey-desktop"
        src="/projetos/crm-dashboard.jpg"
        alt=""
        loading="lazy"
        draggable="false"
      />
      <img
        className="journey-phone"
        src="/projetos/safeimports-mobile.jpg"
        alt=""
        loading="lazy"
        draggable="false"
      />
    </>
  );
}

const chapters = [
  {
    year: '2020',
    team: 'Softplan',
    label: 'Softplan',
    period: 'out 2020 — set 2021',
    role: 'Infraestrutura e dados',
    graphic: DataTrail,
    caption: 'Ilustração do percurso de um dado',
    description:
      'Acompanhei a troca de informações entre sistemas. Quando um dado chegava errado, eu refazia o caminho dele para descobrir a origem do problema.',
  },
  {
    year: '2021',
    team: 'Betha Sistemas',
    label: 'Betha',
    period: 'set 2021 — mai 2022',
    role: 'Desenvolvimento web',
    graphic: WebInterface,
    caption: 'Exemplo ilustrado de um formulário',
    description:
      'Passei a criar as telas que as pessoas usam no navegador. Escrevia o código dos campos e botões e os conectava aos dados do sistema.',
  },
  {
    year: '2023',
    team: 'Topedindo',
    label: 'Topedindo',
    period: 'set 2023 — mar 2025',
    role: 'Design de produto',
    graphic: Prototype,
    caption: 'Exemplo ilustrado de um protótipo',
    description:
      'Com as equipes de marketing e desenvolvimento, desenhei o caminho de quem usa o produto. Testávamos as primeiras versões das telas antes de programar.',
  },
  {
    year: '2024',
    team: 'iSafe TechStore',
    label: 'iSafe',
    period: 'nov 2024 — hoje',
    role: 'Tecnologia e comércio eletrônico',
    graphic: Store,
    caption: 'Loja iSafe e painel de pós-venda com dados de exemplo',
    description:
      'Cuido do catálogo, dos anúncios e das vendas. Também desenvolvi a loja virtual, a página de pagamento e o sistema que usamos para acompanhar cada cliente.',
  },
];

function tilt(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const el = event.currentTarget;
  const box = el.getBoundingClientRect();
  el.style.setProperty('--mx', String((event.clientX - box.left) / box.width - 0.5));
  el.style.setProperty('--my', String((event.clientY - box.top) / box.height - 0.5));
}

export default function AboutSection() {
  const {
    stage,
    meter,
    step: chapter,
    playing,
    paused,
    ended,
    toggle,
    seek: setChapter,
  } = useStoryboard(chapters.length, 7000, false);
  const swipe = useSwipe((direction) => setChapter(chapter + direction));
  const { graphic: Graphic, caption, team, role, description, period } = chapters[chapter];

  function moveTo(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: chapters.length - 1 }[
      event.key
    ];
    if (typeof next !== 'number' || event.altKey || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    const target = (next + chapters.length) % chapters.length;
    event.currentTarget.parentElement?.querySelectorAll('button')[target]?.focus();
    setChapter(target);
  }

  return (
    <section id="sobre" className="journey shell" aria-labelledby="journey-title" data-reveal>
      <div className="journey-intro">
        <div>
          <p className="overline">Sobre mim</p>
          <h2 id="journey-title">
            Minha trajetória<span>.</span>
          </h2>
        </div>
        <div>
          <p>
            Sou o Luiz Amboni, desenvolvedor e designer de produto em Criciúma. Estudei Análise e
            Desenvolvimento de Sistemas no CESUSC.
          </p>
          <div className="journey-links">
            <button type="button" className="journey-play" onClick={toggle}>
              {ended ? (
                <>
                  <RotateCcw /> Rever trajetória
                </>
              ) : paused ? (
                <>
                  <Play /> Continuar
                </>
              ) : (
                <>
                  <Pause /> Pausar
                </>
              )}
              <span aria-hidden="true" ref={meter} />
            </button>
            <Link className="under" to="/curriculo">
              Ver currículo completo <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
      <div ref={stage} className="journey-book" {...swipe}>
        <div
          className="journey-tabs"
          role="group"
          aria-label="Escolha uma empresa pelo ano de início"
          style={{ '--stop': chapter } as CSSProperties}
        >
          {chapters.map((entry, i) => (
            <button
              key={entry.year}
              type="button"
              aria-controls="journey-scene"
              aria-pressed={chapter === i}
              aria-label={entry.year + ' · ' + entry.team}
              onClick={() => setChapter(i)}
              onKeyDown={(event) => moveTo(event, i)}
            >
              {entry.year} <span>{entry.label}</span>
            </button>
          ))}
        </div>
        <div
          id="journey-scene"
          className="journey-scene"
          aria-live={playing ? 'off' : 'polite'}
          aria-atomic="true"
        >
          <figure>
            <div
              className="journey-art"
              aria-hidden="true"
              onPointerMove={tilt}
              onPointerLeave={(event) => {
                event.currentTarget.style.removeProperty('--mx');
                event.currentTarget.style.removeProperty('--my');
              }}
            >
              <div key={team} className="journey-sheet">
                <Graphic />
              </div>
            </div>
            <figcaption key={caption}>{caption}</figcaption>
          </figure>
          <div className="journey-notes" key={team}>
            <p>{period}</p>
            <h3>{team}</h3>
            <p>{role}</p>
            <p>{description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
