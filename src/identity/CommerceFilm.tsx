import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarClock,
  Check,
  CheckCheck,
  ChevronLeft,
  CircleCheck,
  ClipboardList,
  CreditCard,
  Folder,
  Home,
  Inbox,
  MessageCircle,
  MousePointer2,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Search,
  Send,
  ShoppingBag,
  ShoppingCart,
  Store,
  UserRound,
  Wifi,
} from 'lucide-react';
import { useSwipe } from './useSwipe';
import './commerce-film.css';

type FilmProduct = {
  name: string;
  photo: string;
  stock: number;
  question: string;
  help: string;
};

interface FilmProps {
  product: FilmProduct;
  count: number;
  card: boolean;
  packaging: ReactNode;
  trySale: () => void;
}

const chapters = [
  { title: 'Vitrine', link: 'a loja', slug: 'isafe-techstore', detail: 2, time: 5200 },
  { title: 'Pagamento', link: 'o checkout', slug: 'isafe-checkout', detail: 2, time: 5600 },
  { title: 'Pedido', link: 'o checkout', slug: 'isafe-checkout', detail: 2, time: 5500 },
  { title: 'Bling', link: 'o CRM', slug: 'isafe-crm', detail: 0, time: 5500 },
  { title: 'CRM', link: 'o CRM', slug: 'isafe-crm', detail: 1, time: 5600 },
  { title: 'Resposta', link: 'o CRM', slug: 'isafe-crm', detail: 2, time: 5800 },
] as const;
const last = chapters.length - 1;
const motion = '(prefers-reduced-motion: reduce)';
// Like the project gallery, remember only the last place the visitor left.
// Automatic playback never writes to router history or changes the scroll position.
let returnPoint: { key: string; frame: number } | null = null;

function usePlayback() {
  const { key } = useLocation();
  const restored = returnPoint?.key === key;
  const stage = useRef<HTMLDivElement>(null);
  const [frame, setFrame] = useState(() => (restored ? returnPoint!.frame : 0));
  const [run, setRun] = useState(0);
  const [visible, setVisible] = useState(false);
  const [requested, setRequested] = useState(() => !restored && !matchMedia(motion).matches);
  const [ended, setEnded] = useState(false);
  const [inspecting, setInspecting] = useState(restored);
  const playing = requested && visible;
  const progress = useRef(0);
  const duration = chapters[frame].time;
  const liveTime = useRef(0);

  useEffect(() => {
    const media = matchMedia(motion);
    const preference = () => {
      if (media.matches) setRequested(false);
    };

    let onScreen = false;
    const update = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.intersectionRatio >= 0.42;
        update();
      },
      { threshold: 0.42, rootMargin: '-70px 0px 0px' },
    );
    observer.observe(stage.current!);
    document.addEventListener('visibilitychange', update);
    media.addEventListener('change', preference);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
      media.removeEventListener('change', preference);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const offset = progress.current;
    const start = performance.now();
    liveTime.current = start;
    const next = window.setTimeout(
      () => {
        progress.current = 0;
        liveTime.current = 0;
        setInspecting(false);
        if (frame === last) {
          setRequested(false);
          setEnded(true);
        } else setFrame(frame + 1);
      },
      Math.max(0, duration - offset),
    );
    return () => {
      window.clearTimeout(next);
      if (liveTime.current === start) progress.current = offset + performance.now() - start;
    };
  }, [playing, duration, frame, run]);

  function seek(index: number, play = false) {
    progress.current = 0;
    liveTime.current = 0;
    setInspecting(!play);
    setFrame((index + chapters.length) % chapters.length);
    setEnded(false);
    setRequested(play);
    setRun((n) => n + 1);
  }
  return {
    stage,
    frame,
    run,
    ended,
    playing,
    duration,
    seek,
    inspecting,
    pause: () => setRequested(false),
    toggle: () => (ended ? seek(0, true) : setRequested(!requested)),
    remember: () => {
      returnPoint = { key, frame };
      setRequested(false);
    },
  };
}

function StoreLabel() {
  return (
    <b className="ticket-store-label">
      <Store /> Loja virtual
    </b>
  );
}
function Browser({ children, name, icon }: { children: ReactNode; name: string; icon: ReactNode }) {
  return (
    <div className="ticket-window">
      <div className="ticket-chrome">
        <i />
        <i />
        <i /> <span>{name}</span>
        {icon}
      </div>
      {children}
    </div>
  );
}
function Handset({ children }: { children: ReactNode }) {
  return (
    <div className="ticket-phone">
      <div className="ticket-display">
        <div className="ticket-status">
          9:41 <span />
          <Wifi size={13} />
        </div>
        {children}
      </div>
    </div>
  );
}
function ProductPhoto({ product }: { product: FilmProduct }) {
  return (
    <img
      draggable="false"
      loading="lazy"
      decoding="async"
      alt=""
      src={'/identity/comercio/' + product.photo}
    />
  );
}
function Shop({ product, count }: { product: FilmProduct; count: number }) {
  return (
    <Browser name="Carrinho" icon={<ShoppingBag />}>
      <div className="ticket-shop-top">
        <StoreLabel />
        <span />
        <Search />
        <ShoppingCart />
        <em>{count}</em>
      </div>
      <div className="ticket-showcase">
        <div className="ticket-thumb">
          <ProductPhoto product={product} />
        </div>
        <div>
          <small>Produto</small>
          <strong>{product.name}</strong>
          <span>
            {count} {count === 1 ? 'unidade' : 'unidades'}
          </span>
          <b>
            <Check />
            No carrinho
          </b>
        </div>
      </div>
    </Browser>
  );
}
function Payment({
  product,
  count,
  card,
  ready,
}: {
  product: FilmProduct;
  count: number;
  card: boolean;
  ready: boolean;
}) {
  return (
    <Handset>
      <div className="ticket-payment">
        <StoreLabel />
        <strong>Pagamento</strong>
        <div className="ticket-basket">
          <ProductPhoto product={product} />
          <span>
            {product.name}
            <small>Qtd. {count}</small>
          </span>
        </div>
        <span>
          <Check /> Estoque confirmado
        </span>
        <div className="ticket-payment-method">
          {card ? <CreditCard /> : <i />}
          <span>
            {card ? 'Cartão' : 'Pix'}
            <small>{card ? 'PayPal' : 'Mercado Pago'}</small>
          </span>
        </div>
        <b data-ready={ready}>
          {ready ? (
            <>
              <CircleCheck /> Aprovado
            </>
          ) : (
            'Confirmar'
          )}
        </b>
      </div>
    </Handset>
  );
}
function Order({
  product,
  count,
  packaging,
  ready,
}: {
  product: FilmProduct;
  count: number;
  packaging: ReactNode;
  ready: boolean;
}) {
  return (
    <div className="ticket-order">
      {packaging}
      <div>
        <ShoppingBag />
        <span>
          Shopify<small>{ready ? 'Pedido criado' : 'Criando pedido'}</small>
        </span>
        <b>
          #024
          <small>
            Estoque {product.stock}
            {ready && <> → {product.stock - count}</>}
          </small>
        </b>
      </div>
    </div>
  );
}
function Bling({ product, count }: { product: FilmProduct; count: number }) {
  return (
    <Browser name="Bling" icon={<ClipboardList />}>
      <div className="ticket-bling">
        <div>
          <b>bling</b>
          <span>Vendas</span>
          <Search />
        </div>
        <strong>Pedidos de venda</strong>
        <dl>
          <dt>Pedido</dt>
          <dt>Produto</dt>
          <dt>Qtd.</dt>
        </dl>
        <dl>
          <dd>#024</dd>
          <dd>
            <ProductPhoto product={product} />
            {product.name}
          </dd>
          <dd>{count}</dd>
        </dl>
        <p>
          <BadgeCheck /> Venda registrada
        </p>
      </div>
    </Browser>
  );
}
function Crm({ product, answered, sent }: { product: FilmProduct; answered: boolean; sent: boolean }) {
  return (
    <Browser name="Atendimento" icon={<MessageCircle />}>
      <div className="ticket-crm">
        <aside>
          <b>CRM</b>
          <Home />
          <Folder />
          <MessageCircle />
          <UserRound />
        </aside>
        <div>
          <small>Jornada do cliente</small>
          <strong>
            Pós-venda <em>#024</em>
          </strong>
          <p>
            <ProductPhoto product={product} />
            {product.name}
          </p>
          <div className="ticket-event">
            <CircleCheck />
            Venda recebida do Bling
          </div>
          <div className="ticket-event">
            {sent ? <CheckCheck /> : <CalendarClock />}
            {sent ? 'Mensagem enviada' : 'Mensagem programada'}
          </div>
          {answered && (
            <div className="ticket-event ticket-reply">
              <MessageCircle />
              {product.help}
            </div>
          )}
        </div>
      </div>
    </Browser>
  );
}
function WhatsApp({ product, answered, sent }: { product: FilmProduct; answered: boolean; sent: boolean }) {
  return (
    <Handset>
      <div className="ticket-chat">
        <div>
          <ChevronLeft />
          <i>
            <Store />
          </i>
          <b>Loja virtual</b>
        </div>
        <small>WhatsApp</small>
        {sent && <p>{product.question}</p>}
        {answered && (
          <p>
            {product.help}
            <CheckCheck />
          </p>
        )}
        <span>
          <Plus />
          <i />
          <Send />
        </span>
      </div>
    </Handset>
  );
}

export default function CommerceFilm({ product, count, card, packaging, trySale }: FilmProps) {
  const { stage, frame, run, ended, playing, duration, seek, toggle, pause, remember, inspecting } =
    usePlayback();
  const chapter = chapters[frame];
  const swipe = useSwipe((delta) => seek(frame + delta));
  const method = card ? 'Cartão' : 'Pix';
  const processor = card ? 'PayPal' : 'Mercado Pago';
  // Keep both panes in place for the reply. The information now travels right to left.
  const systems = [
    { name: 'Shopify', role: 'Loja virtual', Icon: ShoppingBag, color: '#286329' },
    { name: 'Pagamento', role: method + ' via ' + processor, Icon: CreditCard, color: '#305ac6' },
    { name: 'Shopify', role: 'Pedidos da loja', Icon: ShoppingBag, color: '#286329' },
    { name: 'Bling', role: 'Gestão de vendas', Icon: ClipboardList, color: '#247138' },
    { name: 'CRM', role: 'Atendimento', Icon: Inbox, color: '#155969' },
    { name: 'WhatsApp', role: 'Celular do cliente', Icon: MessageCircle, color: '#007658' },
  ];
  const exchanges = [
    {
      data: 'Itens do carrinho',
      story: 'Criei a tela de pagamento que confere se há estoque para cada item do carrinho.',
    },
    {
      data: method + ' aprovado',
      story: `Assim que o ${processor} aprova o pagamento, o sistema cria o pedido e atualiza o estoque na Shopify.`,
    },
    {
      data: 'Pedido #024',
      story: 'Conectei a Shopify ao Bling. A equipe vê o que separar e em que quantidade.',
    },
    {
      data: 'Dados da venda',
      story: 'O sistema de atendimento lê a venda no Bling e agenda uma mensagem conforme o produto.',
    },
    {
      data: 'Mensagem',
      story: 'No dia marcado, a loja pergunta pelo WhatsApp se deu tudo certo com o produto.',
    },
    {
      data: 'Resposta',
      story: 'Reuni a resposta do WhatsApp e o pedido na mesma tela. A equipe já sabe como ajudar.',
    },
  ];
  const exchange = exchanges[frame];
  const left = Math.min(frame, last - 1);
  const from = systems[frame];
  const to = systems[frame === last ? left : frame + 1];
  const scenes = [
    <Shop product={product} count={count} />,
    <Payment product={product} count={count} card={card} ready={frame >= 1} />,
    <Order product={product} count={count} packaging={packaging} ready={frame >= 2} />,
    <Bling product={product} count={count} />,
    <Crm product={product} answered={frame === 5} sent={frame >= 4} />,
    <WhatsApp product={product} answered={frame === 5} sent={frame >= 4} />,
  ];
  return (
    <section
      className="sale-story sale-film"
      id="na-pratica"
      aria-labelledby="sale-title"
      aria-describedby="sale-intro"
      data-playing={playing}
      data-inspecting={inspecting}
      data-frame={frame}
      data-ended={ended}
      onKeyDown={(e) => {
        if (e.key === 'Escape' || e.key === 'Tab') pause();
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          seek(frame + (e.key === 'ArrowRight' ? 1 : -1));
        }
      }}
    >
      <div className="shell reel-head">
        <div>
          <p className="sale-kicker">
            Projeto real <span>·</span> Loja virtual
          </p>
          <h2 id="sale-title" tabIndex={-1}>
            Da vitrine ao pós-venda.
          </h2>
          <p className="reel-intro" id="sale-intro">
            Desenvolvi toda a experiência de compra desta loja. Simule um pedido e veja como posso
            integrar pagamentos, estoque e atendimento no seu negócio.
          </p>
        </div>
        <button className="reel-try" type="button" onClick={trySale}>
          <MousePointer2 aria-hidden="true" />
          Simular compra
        </button>
      </div>

      <span className="sr-only">
        Exemplo sem compra ou envio de mensagens. {count} × {product.name}, pagamento por {method}.
      </span>
      <div
        className="reel-stage"
        ref={stage}
        {...swipe}
        aria-hidden="true"
        style={{ '--wide': Math.min(frame, 4), '--small': frame } as CSSProperties}
      >
        <div className="reel-network">
          {systems.slice(left, left + 2).map(({ name, role, Icon, color }, column) => (
            <div className="reel-system" key={name + column}>
              <Icon style={{ background: color }} />
              <div>
                <strong>{name}</strong>
                <small>{role}</small>
              </div>
            </div>
          ))}
        </div>
        <div className="reel-line" />
        {scenes.map((scene, i) => (
          <div
            key={i}
            className="reel-cell"
            data-pane={i}
            data-distance={i - Math.min(frame, 4)}
            data-shift={i - frame}
            style={{ '--ordinal': i } as CSSProperties}
          >
            <div className="reel-plane">{scene}</div>
          </div>
        ))}
        <div className="reel-transfer" key={frame + '-' + run} data-return={frame === last}>
          <span>{exchange.data}</span>
          <i />
          <b />
        </div>
        {frame === last && (
          <div className="reel-mobile-receipt">
            <CheckCheck size={18} />
            Resposta salva no CRM
          </div>
        )}
      </div>

      <div className="shell reel-bottom">
        <div className="reel-caption" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
          <p key={frame}>
            <span className="sr-only">
              De {from.name} para {to.name}. {exchange.data}.{' '}
            </span>
            <strong className="reel-mobile-data" aria-hidden="true">{exchange.data}</strong>
            {exchange.story}
            {frame === 2 && (
              <span className="sr-only">
                {' '}
                Estoque de {product.stock} para {product.stock - count}.
              </span>
            )}
            {frame === 4 && <span className="sr-only"> {product.question}</span>}
            {frame === 5 && <span className="sr-only"> {product.help}</span>}
          </p>
          <Link
            to={'/projetos#' + chapter.slug}
            onClick={remember}
            state={{ openedFromGrid: true, stepIndex: chapter.detail }}
            aria-haspopup="dialog"
          >
            Ver {chapter.link}
            <ArrowUpRight />
          </Link>
        </div>
        <div className="reel-controls" role="group" aria-label="Reprodução da venda simulada">
          <button
            type="button"
            className="reel-play"
            onClick={toggle}
            aria-label={ended ? 'Rever simulação' : playing ? 'Pausar simulação' : 'Reproduzir simulação'}
          >
            {ended ? <RotateCcw /> : playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
          </button>
          <div className="reel-steps">
            {chapters.map((chapter, i) => (
              <button
                type="button"
                key={chapter.title}
                onClick={() => seek(i)}
                aria-label={'Etapa ' + (i + 1) + ': ' + chapter.title}
                aria-current={i === frame ? 'step' : undefined}
                data-past={i < frame || ended}
              >
                <span>{chapter.title}</span>
                <b>{i === frame && <i key={run} style={{ animationDuration: duration + 'ms' }} />}</b>
              </button>
            ))}
          </div>
          <button
            type="button"
            className="reel-prev"
            aria-label="Etapa anterior"
            onClick={() => seek(frame - 1)}
          >
            <ArrowLeft />
          </button>
          <button
            type="button"
            className="reel-next"
            aria-label="Próxima etapa"
            onClick={() => seek(frame + 1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
