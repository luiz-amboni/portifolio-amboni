import { useEffect, useRef, useState, type FormEvent, type RefObject } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MessageCircle, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { CONTACT_INFO as me, FORMSPREE_ENDPOINT } from '../../../constants';
import './personal.css';
import './contact.css';

// Five creases converge at the nose. Each point has a depth so the wings
// and the printed monogram stay attached when the visitor tilts the plane.
const paper = [
  [693, 62, 0],
  [42, 226, -163],
  [242, 307, -43],
  [258, 472, -57],
  [318, 346, 16],
  [506, 506, 176],
];

function PaperPlane() {
  const svg = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const scene = svg.current;
    const section = scene.closest('section');
    const faces = scene.querySelectorAll<SVGGElement>('[data-fold]');
    const trail = scene.querySelector<SVGPathElement>('#dispatch-route');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let x = 0,
      y = 0,
      targetX = 0,
      targetY = 0,
      frame = 0;
    function draw() {
      frame = 0;
      x += (targetX - x) * 0.12;
      y += (targetY - y) * 0.12;
      const pitch = y * -0.31,
        yaw = x * 0.3;
      const projected = paper.map(([px, py, z]) => {
        const dx = px - 352,
          dy = py - 278;
        const depth = z * Math.cos(yaw) - dx * Math.sin(yaw);
        return [
          352 + x * 22 + dx * Math.cos(yaw) + z * Math.sin(yaw),
          278 + y * 23 + dy * Math.cos(pitch) - depth * Math.sin(pitch),
        ];
      });
      // Affine map from each original triangle to the same three projected
      // corners. The artwork and its light gradients transform together.
      const [u, v] = paper[0],
        [h, k] = projected[0];
      faces.forEach((face, i) => {
        const [a, b] = paper[i + 1],
          [c, d] = paper[i + 2];
        const [A, B] = projected[i + 1],
          [C, D] = projected[i + 2];
        const det = (a - u) * (d - v) - (c - u) * (b - v);
        const p = ((A - h) * (d - v) - (C - h) * (b - v)) / det;
        const q = ((B - k) * (d - v) - (D - k) * (b - v)) / det;
        const r = ((C - h) * (a - u) - (A - h) * (c - u)) / det;
        const s = ((D - k) * (a - u) - (B - k) * (c - u)) / det;
        face.setAttribute(
          'transform',
          'matrix(' + [p, q, r, s, h - p * u - r * v, k - q * u - s * v].join(' ') + ')',
        );
      });
      const [endX, endY] = projected[3];
      trail.setAttribute(
        'd',
        'M-170 661 C-48 511 220 611 181 458 C145 331 -68 540 81 534 Q154 531 ' + endX + ' ' + (endY - 68),
      );
      if (Math.abs(targetX - x) + Math.abs(targetY - y) > 0.001) frame = requestAnimationFrame(draw);
    }
    const aim = (event?: PointerEvent) => {
      if (motion.matches || (event?.target instanceof Element && event.target.closest('dialog'))) return;
      const bounds = section.getBoundingClientRect();
      const clamp = (value: number) => Math.min(1, Math.max(-1, value));
      targetX = event ? clamp(((event.clientX - bounds.left) / bounds.width) * 2 - 1) : 0;
      targetY = event ? clamp(((event.clientY - bounds.top) / bounds.height) * 2 - 1) : 0;
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const reset = () => aim();
    const stop = () => {
      if (!motion.matches) return;
      cancelAnimationFrame(frame);
      frame = x = y = targetX = targetY = 0;
      draw();
    };
    section.addEventListener('pointermove', aim);
    section.addEventListener('pointerdown', aim);
    section.addEventListener('pointerleave', reset);
    section.addEventListener('pointercancel', reset);
    motion.addEventListener('change', stop);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener('pointermove', aim);
      section.removeEventListener('pointerdown', aim);
      section.removeEventListener('pointerleave', reset);
      section.removeEventListener('pointercancel', reset);
      motion.removeEventListener('change', stop);
    };
  }, []);
  return (
    <div className="dispatch-art" aria-hidden="true">
      <svg ref={svg} viewBox="0 0 740 605" fill="none" focusable="false">
        <defs>
          <linearGradient
            id="dispatch-far"
            gradientUnits="userSpaceOnUse"
            x1="267"
            y1="180"
            x2="334"
            y2="316"
          >
            <stop stopColor="#efffb2" />
            <stop offset=".55" stopColor="#d8fa4c" />
            <stop offset=".95" stopColor="#95b319" />
          </linearGradient>
          <linearGradient
            id="dispatch-spine"
            gradientUnits="userSpaceOnUse"
            x1="256"
            y1="278"
            x2="348"
            y2="399"
          >
            <stop stopColor="#a0b529" />
            <stop offset=".43" stopColor="#6a7b0c" />
            <stop offset=".9" stopColor="#354309" />
          </linearGradient>
          <linearGradient
            id="dispatch-inside"
            gradientUnits="userSpaceOnUse"
            x1="309"
            y1="302"
            x2="415"
            y2="409"
          >
            <stop stopColor="#222907" />
            <stop offset=".48" stopColor="#434f08" />
            <stop offset="1" stopColor="#85991c" />
          </linearGradient>
          <linearGradient
            id="dispatch-near"
            gradientUnits="userSpaceOnUse"
            x1="421"
            y1="215"
            x2="614"
            y2="402"
          >
            <stop stopColor="#f5ffc5" />
            <stop offset=".25" stopColor="#e4ff83" />
            <stop offset=".63" stopColor="#d1f747" />
            <stop offset="1" stopColor="#b3d229" />
          </linearGradient>
          <linearGradient id="dispatch-line" x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="#d6fa50" stopOpacity="0" />
            <stop offset=".46" stopColor="#d6fa50" stopOpacity=".52" />
            <stop offset="1" stopColor="#e5ff89" />
          </linearGradient>
          <path
            id="dispatch-route"
            d="M-170 661 C-48 511 220 611 181 458 C145 331 -68 540 81 534 Q154 531 258 404"
          />
        </defs>
        <g stroke="url(#dispatch-line)" strokeWidth="2.2" strokeLinecap="round">
          <use href="#dispatch-route" strokeDasharray="8 10" className="dispatch-route" />
        </g>
        <g className="dispatch-airframe" strokeLinejoin="round">
          <g data-fold="">
            <path d="M42 226 693 62 242 307Z" fill="url(#dispatch-far)" stroke="#d4ee67" strokeWidth="1.5" />
            <path d="M42 226 693 62 142 222Z" fill="#fffffc" opacity=".23" />
            <path d="M42 226 242 307" stroke="#98ae31" strokeWidth="2" />
          </g>
          <g data-fold="">
            <path d="M242 307 693 62 258 472Z" fill="url(#dispatch-spine)" stroke="#839722" />
            <path d="M242 307 693 62 249 317Z" fill="#d8f465" opacity=".4" />
            <path d="M258 472 242 307 693 62" stroke="#efffab" strokeWidth="1.6" />
          </g>
          <g data-fold="">
            <path d="M258 472 693 62 318 346Z" fill="url(#dispatch-inside)" stroke="#354308" />
            <path d="M258 472 693 62" stroke="#c6dd5b" strokeWidth="1.3" />
          </g>
          <g data-fold="">
            <path
              d="M318 346 693 62 506 506Z"
              fill="url(#dispatch-near)"
              stroke="#dcff6b"
              strokeWidth="1.5"
            />
            <path d="M318 346 693 62 331 353Z" fill="#f8ffdf" opacity=".65" />
            <path d="M318 346 506 506 693 62" stroke="#98b129" strokeWidth="2" />
            <path d="M318 346 693 62" stroke="#faffdd" strokeWidth="2.4" />
            <g fill="#182100" transform="matrix(1.43 1.23 -1.31 1.41 466 302)">
              <path d="M1 36 21 2h10L11 36zM16 36 26 19h10L26 36zM30 36 35.4 26.6 30 17.3 35.2 8.3 51 36Z" />
            </g>
          </g>
        </g>
      </svg>
    </div>
  );
}

const areas = [
  'Ainda estou definindo',
  'Loja virtual',
  'Sistema sob medida',
  'Automação',
  'Site ou interface',
  'Segurança digital',
  'Outro',
];
export default function ContactSection({ dialog }: { dialog: RefObject<HTMLDialogElement | null> }) {
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(copyTimer.current), []);
  const { search } = useLocation();
  const [picked, choose] = useState<string>();
  const area =
    picked ?? (new URLSearchParams(search).get('servico') === 'seguranca' ? 'Segurança digital' : areas[0]);
  const [message, write] = useState('');
  const [status, update] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const text =
    'Olá, Luiz! Vi seu portfólio e gostaria de conversar sobre um projeto.\n' + area + '\n' + message.trim();
  const email =
    'mailto:' +
    me.EMAIL +
    '?subject=' +
    encodeURIComponent('Projeto · ' + area) +
    '&body=' +
    encodeURIComponent(text);
  const whats = me.WHATSAPP_LINK + '?text=' + encodeURIComponent(text);
  async function copy() {
    try {
      await navigator.clipboard.writeText(me.EMAIL);
      setCopied(true);
      window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const address = document.querySelector('.dispatch-mail a');
      if (address) window.getSelection()?.selectAllChildren(address);
    }
  }
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!FORMSPREE_ENDPOINT || status === 'sending' || status === 'sent') return;
    const data = new FormData(e.currentTarget);
    if (!message.trim()) return;
    update('sending');
    try {
      const result = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...Object.fromEntries(data),
          tipo_de_projeto: area,
          mensagem: message.trim(),
        }),
      });
      update(result.ok ? 'sent' : 'error');
    } catch {
      update('error');
    }
  }
  return (
    <section id="contato" aria-labelledby="dispatch-title" className="dispatch">
      <div className="shell dispatch-wrap" data-reveal>
        <div className="dispatch-title">
          <p className="overline">Contato</p>
          <h2 id="dispatch-title">
            Vamos criar
            <br />
            juntos<span>?</span>
          </h2>
        </div>
        <PaperPlane />
        <div className="dispatch-details">
          <p>Me conte o que você quer criar, automatizar ou proteger.</p>
          <div className="dispatch-actions">
            <button
              type="button"
              className="pill"
              aria-haspopup="dialog"
              onClick={() => dialog.current?.showModal()}
            >
              Contar sobre o projeto <ArrowUpRight aria-hidden="true" size={20} />
            </button>
            <a href={me.WHATSAPP_MSG} rel="noopener noreferrer" target="_blank" className="pill">
              <MessageCircle aria-hidden="true" size={19} /> WhatsApp
            </a>
          </div>
          <div className="dispatch-mail">
            <a href={'mailto:' + me.EMAIL}>{me.EMAIL}</a>
            <button type="button" aria-label="Copiar e-mail" onClick={copy} title="Copiar e-mail">
              {copied ? <Check aria-hidden="true" size={18} /> : <Copy aria-hidden="true" size={17} />}
            </button>
            <span role="status">{copied ? 'Copiado' : ''}</span>
          </div>
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="brief-title"
        className="brief dispatch-brief"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <form onSubmit={send}>
          <button
            className="brief-x"
            type="button"
            onClick={() => dialog.current.close()}
            aria-label="Fechar"
          >
            <X size={20} />
          </button>
          <p className="overline">Seu projeto</p>
          <h2 id="brief-title">O que você tem em mente?</h2>
          <div role="group" aria-label="Tipo de projeto">
            {areas.map((a) => (
              <button type="button" key={a} aria-pressed={area === a} onClick={() => choose(a)}>
                {a}
              </button>
            ))}
          </div>
          <label>
            Sobre o projeto
            <textarea
              rows={4}
              maxLength={850}
              value={message}
              onChange={(e) => write(e.target.value)}
              required
              placeholder={
                area === 'Segurança digital'
                  ? 'O que você quer proteger? Descreva a situação sem incluir senhas ou dados privados.'
                  : 'Pode escrever do seu jeito. O que você gostaria de criar ou facilitar no seu dia a dia?'
              }
            />
          </label>
          {FORMSPREE_ENDPOINT && status !== 'sent' && (
            <>
              <label>
                Nome
                <input name="nome" autoComplete="name" maxLength={100} required />
              </label>
              <label>
                E-mail
                <input name="email" autoComplete="email" type="email" required />
              </label>
              <button disabled={status === 'sending' || !message.trim()} className="pill dark" type="submit">
                {status === 'sending' ? 'Enviando…' : 'Enviar mensagem'} <ArrowUpRight size={17} />
              </button>
            </>
          )}
          {status === 'sent' ? (
            <p role="status">Obrigado! Recebi sua mensagem.</p>
          ) : (
            <>
              {status === 'error' && (
                <p role="alert">O envio falhou. Você pode usar o WhatsApp ou o e-mail abaixo.</p>
              )}
              <p>Abra a conversa com o texto pronto. Você confere antes de enviar.</p>
              <div className="send-options">
                <a className="pill dark" rel="noopener noreferrer" target="_blank" href={whats}>
                  <MessageCircle size={17} />
                  WhatsApp
                </a>
                <a className="pill" href={email}>
                  <Mail size={17} />
                  E-mail
                </a>
              </div>
            </>
          )}
          <Link to="/politica-privacidade" onClick={() => dialog.current?.close()}>
            Privacidade
          </Link>
        </form>
      </dialog>
    </section>
  );
}
