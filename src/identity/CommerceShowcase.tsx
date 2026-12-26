import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CreditCard,
  MessageCircle,
  Minus,
  Package,
  Plus,
  CircleAlert,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './commerce.css';
import CommerceFilm from './CommerceFilm';

const journey = [
  {
    label: 'Vitrine',
    detail: 0,
    slug: 'isafe-techstore',
    story:
      'Criei a vitrine e o carrinho da loja. Escolha o produto e a quantidade para ver como a equipe recebe o pedido.',
    link: 'Ver a loja por dentro',
    action: 'Ir ao pagamento',
  },
  {
    label: 'Pagamento',
    detail: 2,
    slug: 'isafe-checkout',
    story:
      'Desenvolvi a tela que confere o estoque antes de cobrar. Ela calcula o frete e conecta a loja ao Mercado Pago para Pix e ao PayPal para cartão.',
    link: 'Explorar o checkout',
    action: 'Simular pagamento',
  },
  {
    label: 'Pedido',
    detail: 2,
    slug: 'isafe-checkout',
    story:
      'Liguei a confirmação do pagamento à criação do pedido na Shopify. A loja desconta do estoque a quantidade vendida e a equipe vê o que precisa separar.',
    link: 'Ver como integrei os pedidos',
    action: 'Ver pós-venda',
  },
  {
    label: 'Pós-venda',
    detail: 1,
    slug: 'isafe-crm',
    story:
      'Criei o CRM que organiza o atendimento. Quando a venda entra no Bling, o sistema agenda mensagens de acordo com o produto. A equipe acompanha cada resposta.',
    link: 'Conhecer o CRM',
    action: 'Recomeçar',
  },
] as const;

const products = [
  {
    name: 'Instax Mini 13',
    photo: 'instax-mini-13-roxa.jpg',
    question: 'Oi! Já tirou a primeira foto com a sua Instax?',
    help: 'Como coloco o filme?',
    color: '#e3dff2',
    stock: 5,
  },
  {
    name: 'JBL Charge 5',
    photo: 'jbl-charge-5-vermelha.jpg',
    question: 'Oi! Conseguiu conectar a JBL ao celular?',
    help: 'Como uso o Bluetooth?',
    color: '#f5ded7',
    stock: 4,
  },
  {
    name: 'Stanley Quencher',
    photo: 'stanley-quencher-cream.jpg',
    question: 'Oi! Tudo certo com seu Stanley Quencher?',
    help: 'Como limpo a tampa?',
    color: '#e5eadb',
    stock: 6,
  },
] as const;

// All quantities and replies belong to this example, with no connection to the store.
type Demo = {
  step: number;
  item: number;
  card: boolean;
  count: number;
  recovery: 'normal' | 'failure' | 'recovered';
  reply: string;
};
const initial: Demo = { step: 0, item: 0, card: false, count: 1, recovery: 'normal', reply: '' };

function PixSymbol() {
  return (
    <svg
      aria-hidden="true"
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
    >
      <rect x="4" y="4" width="16" height="16" rx="3" transform="rotate(45 12 12)" />
      <path d="M5 7h3l4 4 4-4h3M5 17h3l4-4 4 4h3" />
    </svg>
  );
}

// A hinged paper carton in local 3D coordinates, with the original photo on the inner package.
function Packing({ photo, count, passive }: { photo: string; count: number; passive?: boolean }) {
  const [run, setRun] = useState(0);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  const opened = reduced && run % 2 === 1;
  return (
    <button
      type="button"
      className="sale-pack"
      disabled={passive}
      aria-label={reduced ? (opened ? 'Fechar embalagem' : 'Abrir embalagem') : 'Rever embalagem do pedido'}
      onClick={() => setRun((n) => n + 1)}
    >
      <span className="sale-pack-shadow" aria-hidden="true" />
      <span className="sale-carton" data-open={opened} key={run} aria-hidden="true">
        <span className="sale-backwall" />
        <span className="sale-floor" />
        <span className="sale-goods">
          <img src={'/identity/comercio/' + photo} alt="" draggable="false" />
          {count > 1 && <span>×{count}</span>}
        </span>
        <span className="sale-sidewall sale-west" />
        <span className="sale-sidewall sale-east">
          <span>↑↑</span>
        </span>
        <span className="sale-frontwall">
          <Package />
        </span>
        <span className="sale-flap sale-near" />
        <span className="sale-flap sale-far" />
        <span className="sale-flap sale-leftfold" />
        <span className="sale-flap sale-rightfold" />
        <span className="sale-tape" />
      </span>
      <RotateCcw size={15} aria-hidden="true" />
    </button>
  );
}

export default function CommerceShowcase() {
  const { pathname, hash, search, state } = useLocation();
  const navigate = useNavigate();
  const { item, count, card } = { ...initial, ...state?.commerce };
  const product = products[item];
  const manual = state?.saleMode === 'manual';
  function switchMode() {
    navigate(
      { pathname, hash, search },
      {
        replace: true,
        preventScrollReset: true,
        state: { ...state, saleMode: manual ? 'film' : 'manual' },
      },
    );
    requestAnimationFrame(() => document.getElementById('sale-title')?.focus({ preventScroll: true }));
  }

  if (manual) return <ManualSale returnToFilm={switchMode} />;
  return (
    <CommerceFilm
      product={product}
      count={count}
      card={card}
      trySale={switchMode}
      packaging={<Packing photo={product.photo} count={count} passive />}
    />
  );
}

function ManualSale({ returnToFilm }: { returnToFilm: () => void }) {
  const { pathname, hash, search, state } = useLocation();
  const navigate = useNavigate();
  const tabs = useRef<HTMLButtonElement[]>([]);
  const advanceButton = useRef<HTMLButtonElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const [player, setPlayer] = useState<'idle' | 'playing' | 'paused'>('idle');
  const playing = player === 'playing';
  const timer = useRef({ phase: '', elapsed: 0 });
  const touch = useRef<[number, number] | null>(null);
  // Restore the visitor's product and step after returning from the project dialog.
  const selection: Demo = { ...initial, ...state?.commerce };
  const { step, item, card, count, recovery, reply } = selection;
  const part = journey[step];
  const product = products[item];
  const failed = recovery === 'failure';
  const pending = step === 2 && failed;
  const packed = step === 2 && !pending;
  const method = card ? 'Cartão' : 'Pix';
  const stock = product.stock - count;
  const description = pending
    ? 'O pagamento foi aprovado, mas o pedido não apareceu na loja. Programei uma conferência diária que procura essas vendas, tenta recuperar o pedido e avisa a equipe se precisar de ajuda.'
    : step === 2 && recovery === 'recovered'
      ? 'Neste exemplo, a conferência que desenvolvi encontrou o pagamento e recuperou o pedido. O estoque foi atualizado sem cobrar o cliente de novo.'
      : part.story;
  const status = [
    product.stock + ' em estoque, ' + count + ' na seleção',
    method + ' selecionado, estoque conferido',
    pending
      ? 'Pagamento aprovado, pedido pendente'
      : method + ' aprovado, pedido criado, ' + stock + ' em estoque',
    reply ? 'Resposta registrada no histórico' : product.question,
  ][step];

  const complete = step === 3 && !!reply;
  const phase = [step, item, card, count, recovery, reply].join('/');
  const duration = [2400, 4600, 4900, 3400][step];

  const write = useCallback(
    (patch: Partial<Demo>) => {
      navigate(
        { pathname, hash, search },
        {
          replace: true,
          preventScrollReset: true,
          state: { ...state, commerce: { ...initial, ...state?.commerce, ...patch } },
        },
      );
    },
    [navigate, pathname, hash, search, state],
  );

  // Keep the current scene on pause, and never navigate away from another section or a project dialog.
  useEffect(() => {
    if (!playing) return;
    const pause = () => setPlayer('paused');
    const hidden = () => {
      if (document.hidden) pause();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.2) pause();
      },
      { threshold: 0.2 },
    );
    observer.observe(scene.current!);
    document.addEventListener('visibilitychange', hidden);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', hidden);
    };
  }, [playing]);

  useEffect(() => {
    if (!playing) return;
    if (timer.current.phase !== phase) timer.current = { phase, elapsed: 0 };
    const clock = timer.current;
    const start = performance.now();
    const task = window.setTimeout(
      () => {
        if (step === 3) {
          write({ reply: product.help });
          setPlayer('idle');
        } else if (pending) write({ recovery: 'recovered' });
        else write({ step: step + 1 });
      },
      Math.max(0, duration - clock.elapsed),
    );
    return () => {
      window.clearTimeout(task);
      clock.elapsed += performance.now() - start;
    };
  }, [playing, phase, step, duration, write, pending, product]);

  function togglePlay() {
    if (playing) return setPlayer('paused');
    if (complete) write({ ...initial, item, count, card });
    setPlayer('playing');
  }

  function goTo(next: number) {
    const recovery = next === 2 || (next === 3 && !failed) ? selection.recovery : 'normal';
    change({ step: next, recovery, reply: '' });
  }

  function advance() {
    if (pending) change({ recovery: 'recovered' });
    else if (step === journey.length - 1) change(initial);
    else goTo(step + 1);
  }

  function change(patch: Partial<Demo>) {
    setPlayer('idle');
    timer.current = { phase: '', elapsed: 0 };
    write(patch);
  }

  function choose(offset: number) {
    change({ ...initial, item: (item + offset + products.length) % products.length });
  }

  function selectTab(event: React.KeyboardEvent, i: number) {
    const n = journey.length;
    const next = { ArrowLeft: (i + n - 1) % n, ArrowRight: (i + 1) % n, Home: 0, End: n - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    tabs.current[next].focus();
    goTo(next);
  }

  return (
    <section
      className="sale-story"
      aria-labelledby="sale-title"
      id="na-pratica"
      onKeyDown={(e) => {
        if (playing && (e.key === 'Escape' || e.key === 'Tab')) setPlayer('paused');
      }}
      onClickCapture={(e) => {
        const target = e.target as Element;
        if (target.closest('.sale-pack')) {
          timer.current = { phase: '', elapsed: 0 };
          setPlayer('idle');
        } else if (playing && !target.closest('.sale-play')) setPlayer('paused');
      }}
    >
      <div className="shell sale-layout">
        <div className="sale-heading">
          <button type="button" className="sale-kicker sale-back" onClick={returnToFilm}>
            <ArrowLeft size={16} /> Voltar ao filme
          </button>
          <h2 id="sale-title" tabIndex={-1}>
            Simule uma compra.
          </h2>
        </div>
        <div className="sale-switch" role="tablist" aria-label="Etapas da venda">
          {journey.map(({ label }, i) => (
            <button
              type="button"
              key={label}
              role="tab"
              id={'sale-tab-' + i}
              aria-controls="sale-scene"
              aria-selected={step === i}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              tabIndex={step === i ? 0 : -1}
              onClick={() => step !== i && goTo(i)}
              onKeyDown={(e) => selectTab(e, i)}
            >
              {label}
            </button>
          ))}
        </div>
        <div
          ref={scene}
          className="sale-scene"
          data-packed={packed}
          data-player={player}
          id="sale-scene"
          role="tabpanel"
          aria-labelledby={'sale-tab-' + step}
          style={{ backgroundColor: product.color }}
          data-step={step}
        >
          <div className="sale-track">
            <span>Simulação</span>
            <button type="button" className="sale-play" onClick={togglePlay}>
              {playing ? (
                <Pause size={13} fill="currentColor" />
              ) : complete ? (
                <RotateCcw size={14} />
              ) : (
                <Play size={12} fill="currentColor" />
              )}
              {playing ? 'Pausar' : complete ? 'Rever' : player === 'paused' ? 'Retomar' : 'Assistir'}
            </button>
          </div>
          {player !== 'idle' && (
            <span
              aria-hidden="true"
              key={phase}
              className="sale-progress"
              style={{ animationDuration: duration + 'ms' }}
            />
          )}
          <span className="sr-only" aria-live="polite">
            {part.label}, {product.name}, {status}. Simulação sem transação real.
          </span>
          <div
            className="sale-product"
            data-item={item}
            onTouchStart={(e) => {
              const f = e.touches[0];
              touch.current = !step && e.touches.length === 1 ? [f.clientX, f.clientY] : null;
            }}
            onTouchCancel={() => {
              touch.current = null;
            }}
            onTouchEnd={(e) => {
              if (!touch.current) return;
              const [x, y] = touch.current;
              touch.current = null;
              const f = e.changedTouches[0];
              const dx = f.clientX - x;
              if (Math.abs(dx) > 42 && Math.abs(dx) > 2 * Math.abs(f.clientY - y)) choose(dx < 0 ? 1 : -1);
            }}
          >
            <img
              src={'/identity/comercio/' + product.photo}
              key={product.photo}
              loading="lazy"
              decoding="async"
              draggable="false"
              alt={product.name}
            />
          </div>
          <p key={product.name} className="sale-title">
            {step !== 0 && <span>{count} × </span>}
            {product.name}
          </p>
          {step === 0 && (
            <>
              <div className="sale-quantity">
                <div role="group" aria-label="Quantidade">
                  <button
                    type="button"
                    aria-label="Diminuir quantidade"
                    disabled={count === 1}
                    onClick={() => change({ count: count - 1 })}
                  >
                    <Minus size={16} />
                  </button>
                  <span key={count}>{count}</span>
                  <button
                    type="button"
                    aria-label="Aumentar quantidade"
                    disabled={count === product.stock}
                    onClick={() => change({ count: count + 1 })}
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <span>
                  {count === product.stock
                    ? 'Limite de ' + count + ' unidades'
                    : product.stock + ' em estoque'}
                </span>
              </div>
              <button
                type="button"
                className="sale-arrow sale-left"
                aria-label="Produto anterior"
                onClick={() => choose(-1)}
              >
                <ArrowLeft />
              </button>
              <button
                type="button"
                className="sale-arrow sale-right"
                aria-label="Próximo produto"
                onClick={() => choose(1)}
              >
                <ArrowRight />
              </button>
            </>
          )}
          {step === 1 && (
            <div className="sale-stage sale-pay">
              <p>
                <Check size={16} />
                {count === 1 ? 'Estoque confirmado' : 'Estoque confirmado para ' + count + ' unidades'}
              </p>
              <div role="group" aria-label="Forma de pagamento simulada">
                <button type="button" aria-pressed={!card} onClick={() => change({ card: false })}>
                  <PixSymbol /> Pix <small>Mercado Pago</small>
                </button>
                <button type="button" aria-pressed={card} onClick={() => change({ card: true })}>
                  <CreditCard size={19} /> Cartão <small>PayPal</small>
                </button>
              </div>
              <label>
                <input
                  type="checkbox"
                  checked={failed}
                  onChange={(e) => change({ recovery: e.target.checked ? 'failure' : 'normal' })}
                />
                Simular falha ao criar o pedido
              </label>
              <small>Sem cobrança real.</small>
            </div>
          )}

          {pending && (
            <div className="sale-stage sale-order">
              <p>
                <Check aria-hidden="true" size={16} />
                {method} aprovado
              </p>
              <div className="sale-receipt">
                <h3>
                  <CircleAlert size={20} aria-hidden="true" />
                  Pedido pendente
                </h3>
                <div className="sale-shelf" aria-hidden="true">
                  {Array.from({ length: product.stock }, (_, i) => (
                    <span key={i}>
                      <img src={'/identity/comercio/' + product.photo} alt="" />
                    </span>
                  ))}
                </div>
                <p>Estoque sem alteração</p>
                <strong>{product.stock} em estoque</strong>
              </div>
            </div>
          )}
          {packed && (
            <div className="sale-stage sale-packed">
              <p>
                <Check aria-hidden="true" size={16} />
                {method} aprovado
              </p>
              <Packing photo={product.photo} count={count} />
              <div className="sale-receipt">
                <h3>{recovery === 'recovered' ? 'Pedido recuperado' : 'Pedido criado'}</h3>
                <strong>
                  <s>{product.stock}</s>
                  <ArrowRight size={18} />
                  {stock} em estoque
                </strong>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="sale-stage sale-follow">
              <p>
                <MessageCircle size={17} aria-hidden="true" />
                WhatsApp da loja
              </p>
              <div className="sale-chat">{product.question}</div>
              {reply ? (
                <div className="sale-chat sale-answer">{reply}</div>
              ) : (
                <div role="group" aria-label="Simular resposta do cliente">
                  {['Tudo certo!', product.help].map((text) => (
                    <button
                      key={text}
                      type="button"
                      onClick={() => {
                        change({ reply: text });
                        advanceButton.current?.focus({ preventScroll: true });
                      }}
                    >
                      {text}
                    </button>
                  ))}
                </div>
              )}
              <small>
                {reply ? (
                  <>
                    <Check size={15} />
                    Resposta no histórico do pedido
                  </>
                ) : (
                  'Escolha uma resposta para simular.'
                )}
              </small>
            </div>
          )}

          <button ref={advanceButton} type="button" className="sale-advance" onClick={advance}>
            {pending ? 'Simular conferência' : part.action}
            {step === 3 ? (
              <RotateCcw size={17} aria-hidden="true" />
            ) : (
              <ArrowRight size={18} aria-hidden="true" />
            )}
          </button>
        </div>
        <div className="sale-info" key={step + '-' + recovery}>
          <p>{description}</p>
          <Link
            to={'/projetos#' + part.slug}
            state={{ openedFromGrid: true, stepIndex: reply ? 2 : part.detail }}
            aria-haspopup="dialog"
          >
            {part.link}
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
