import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { reduce } from './useOpening';
import './idea-shop.css';

const finishes = [
  ['Grafite', '#38393d', '#85878d', '#18191c'],
  ['Coral', '#d84d23', '#ff945b', '#712511'],
  ['Petróleo', '#1a696b', '#61b1aa', '#0c323a'],
];

function Headphones() {
  const id = useId();
  const paint = (key: string) => 'url(#' + id + key + ')';
  const arc = 'M48 180C9 76 71 19 146 19S277 85 242 184';
  return (
    <svg className="idea-shop-product" viewBox="0 0 300 300" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id + 'band'} x1="28" y1="80" x2="262" y2="145" gradientUnits="userSpaceOnUse">
          <stop stopColor="var(--hp-low)" />
          <stop offset=".17" stopColor="var(--hp-mid)" />
          <stop offset=".47" stopColor="var(--hp-high)" />
          <stop offset=".69" stopColor="var(--hp-mid)" />
          <stop offset=".92" stopColor="var(--hp-low)" />
          <stop offset="1" stopColor="var(--hp-mid)" />
        </linearGradient>
        <linearGradient id={id + 'trim'} x1="0" y1="0" x2="1" y2=".15">
          <stop stopColor="#272220" />
          <stop offset=".16" stopColor="#e9e3dc" />
          <stop offset=".31" stopColor="#aba49b" />
          <stop offset=".53" stopColor="#fffefa" />
          <stop offset=".74" stopColor="#777672" />
          <stop offset="1" stopColor="#181819" />
        </linearGradient>
        <linearGradient id={id + 'shell'} x2=".9" y2=".52">
          <stop stopColor="var(--hp-high)" />
          <stop offset=".16" stopColor="var(--hp-mid)" />
          <stop offset=".5" stopColor="var(--hp-low)" />
          <stop offset=".84" stopColor="var(--hp-mid)" />
          <stop offset="1" stopColor="var(--hp-low)" />
        </linearGradient>
        <linearGradient id={id + 'pad'} x1=".28" y1="0" x2=".72" y2="1">
          <stop stopColor="#181615" />
          <stop offset=".15" stopColor="#4c4846" />
          <stop offset=".35" stopColor="#201f20" />
          <stop offset=".7" stopColor="#0b0a0b" />
          <stop offset=".91" stopColor="#383433" />
          <stop offset="1" stopColor="#171416" />
        </linearGradient>
        <radialGradient id={id + 'face'} cx=".27" cy=".13" r=".95">
          <stop stopColor="var(--hp-high)" />
          <stop offset=".5" stopColor="var(--hp-mid)" />
          <stop offset="1" stopColor="var(--hp-low)" />
        </radialGradient>
        <radialGradient id={id + 'shine'} cx=".15" cy=".05" r="1">
          <stop stopColor="white" stopOpacity=".5" />
          <stop offset=".48" stopColor="white" stopOpacity="0" />
          <stop offset=".94" stopColor="#221510" stopOpacity=".09" />
          <stop offset="1" stopColor="#fff" stopOpacity=".22" />
        </radialGradient>
        <radialGradient id={id + 'hollow'} cx=".32" cy=".24" r=".88">
          <stop stopColor="#060606" />
          <stop offset=".64" stopColor="#151414" />
          <stop offset="1" stopColor="#55504c" />
        </radialGradient>
        <pattern id={id + 'mesh'} patternUnits="userSpaceOnUse" width="3" height="3">
          <circle cx="1.5" cy="1.5" r=".82" fill="#080706" />
        </pattern>
      </defs>
      <g transform="rotate(-14 150 150)">
        <path d={arc} stroke="var(--hp-low)" strokeWidth="34" transform="translate(-4 6)" />
        <path d={arc} stroke={paint('band')} strokeWidth="32" />
        <path d={arc} stroke="#fff" strokeOpacity=".25" strokeWidth="1.9" transform="translate(0 -14)" />
        <path d="M58 107C79 17 226 13 235 126" stroke={paint('pad')} strokeWidth="16" strokeLinecap="round" />
        <path d="M52 101C68 13 224 4 240 114" stroke="#fff" strokeOpacity=".37" strokeDasharray="2 3" />
        <path d="M29 120L36 175L54 173L49 116Z" fill={paint('trim')} />
        <path d="M19 109L21 135Q36 142 56 130L56 107" fill={paint('shell')} />
        <g transform="translate(80 199) rotate(-24)">
          <rect x="-50" y="-59" width="74" height="118" rx="34" fill={paint('shell')} />
          <rect x="-40" y="-62" width="72" height="125" rx="34" stroke="#ffffff45" fill={paint('face')} />
          <rect x="-28" y="-65" width="79" height="130" rx="37" fill={paint('pad')} />
          <rect x="-15" y="-64" width="72" height="128" rx="34" fill={paint('pad')} stroke="#171416" />
          <rect x="-12" y="-61" width="66" height="122" rx="33" stroke="#ffffff42" strokeDasharray="1.2 3" />
          <rect x="2" y="-44" width="40" height="88" rx="20" fill={paint('hollow')} />
          <rect x="5" y="-37" width="28" height="71" rx="14" fill={paint('mesh')} />
          <path d="M6 37Q18 53 34 37" stroke="#ffffff4d" strokeWidth="2" />
        </g>
        <g transform="translate(204 210) rotate(27)">
          <rect x="-69" y="-72" width="93" height="142" rx="45" fill={paint('pad')} />
          <rect x="-57" y="-73" width="95" height="143" rx="46" stroke="#0007" fill={paint('pad')} />
          <rect x="-53" y="-69" width="87" height="136" rx="42" stroke="#ffffff40" strokeDasharray="1.4 3" />
          <rect x="-42" y="-72" width="97" height="142" rx="45" fill="#161414" />
          <rect x="-37" y="-71" width="100" height="141" rx="47" fill={paint('shell')} />
          <path d="M-29 -44V-12M-29 -3V8" stroke="#090809" strokeWidth="5" strokeLinecap="round" />
          <path d="M-28 -44V-12M-28 -3V8" stroke="#ede6d461" strokeWidth="2.3" strokeLinecap="round" />
          <circle cx="-29" cy="18" r="1.7" fill="#deffa0" />
          <rect
            x="-18"
            y="-71"
            width="94"
            height="139"
            rx="46"
            fill={paint('face')}
            stroke="#ffffff52"
            strokeWidth="1.5"
          />
          <rect x="-14" y="-66" width="86" height="129" rx="42" fill={paint('shine')} stroke="#0005" />
          <path d="M6 -54Q48 -76 66 -30" stroke="#fff" strokeOpacity=".32" strokeWidth="1.4" />
          <path d="M19 51h17" stroke="#070606" strokeWidth="3.7" strokeLinecap="round" />
          <rect x="10" y="-122" width="32" height="118" rx="16" fill={paint('trim')} />
          <rect x="5" y="-152" width="42" height="68" rx="11" fill={paint('shell')} />
          <path d="M7 -95Q24 -90 45 -95" stroke="#181111" strokeOpacity=".53" strokeWidth="2" />
          <rect x="5" y="-81" width="42" height="88" rx="21" fill={paint('face')} stroke="#17050340" />
          <circle cx="26" cy="-15" r="18" fill={paint('shell')} stroke="#ffeec944" />
          <circle cx="26" cy="-15" r="14" fill={paint('face')} />
          <path d="M21 -17h2m3 0h2m3 0h2" stroke="#0008" strokeWidth="2" />
        </g>
      </g>
    </svg>
  );
}

export default function IdeaShop({ active }: { active: boolean }) {
  const [color, setColor] = useState(0);
  const [added, setAdded] = useState(false);
  const [manual, setManual] = useState(false);
  const elapsed = useRef(0);
  useEffect(() => {
    const motion = matchMedia(reduce);
    if (!active || manual || motion.matches) return;
    const start = performance.now();
    const timers: number[] = [];
    if (elapsed.current < 1760) timers.push(window.setTimeout(() => setColor(1), 1760 - elapsed.current));
    if (elapsed.current < 4110) timers.push(window.setTimeout(() => setAdded(true), 4110 - elapsed.current));
    const stop = () => timers.forEach(clearTimeout);
    motion.addEventListener('change', stop);
    return () => {
      stop();
      elapsed.current += performance.now() - start;
      motion.removeEventListener('change', stop);
    };
  }, [active, manual]);

  const [name, mid, high, low] = finishes[color];
  return (
    <div
      className="idea-shop"
      data-active={active}
      style={{ '--hp-mid': mid, '--hp-low': low, '--hp-high': high } as CSSProperties}
      onPointerDown={() => setManual(true)}
      onFocus={() => setManual(true)}
    >
      <div className="idea-shop-image">
        <Headphones />
      </div>
      <div className="idea-shop-choice">
        <strong>Fone sem fio</strong>
        <span>R$ 299</span>
        <div className="idea-shop-colors" role="group" aria-label="Cor do fone">
          {finishes.map(([tone, swatch], i) => (
            <button
              type="button"
              aria-label={tone}
              aria-pressed={color === i}
              key={tone}
              onClick={() => {
                setManual(true);
                if (i !== color) {
                  setColor(i);
                  setAdded(false);
                }
              }}
            >
              <i style={{ background: swatch }}>{i === color && <Check />}</i>
            </button>
          ))}
        </div>
        <button
          type="button"
          className="idea-shop-add"
          aria-label={added ? 'Retirar fone da sacola' : 'Adicionar fone à sacola'}
          aria-pressed={added}
          onClick={() => {
            setManual(true);
            setAdded(!added);
          }}
        >
          {added ? <Check /> : <ShoppingBag />}
          {added ? 'Na sacola' : 'Adicionar'}
        </button>
        <span className="sr-only" role="status">
          {added ? 'Na sacola. ' : ''}Fone sem fio, {name}, R$ 299.
        </span>
      </div>
    </div>
  );
}
