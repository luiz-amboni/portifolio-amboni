import { useState, type ComponentType, type ReactNode } from 'react';
import {
  ArrowRight,
  CheckCheck,
  ChevronRight,
  CircleCheck,
  CircleAlert,
  FileText,
  MessageCircle,
  Monitor,
  RotateCcw,
  Smartphone,
  Truck,
} from 'lucide-react';
import type { Service } from './services';
import { Notebook } from './Notebook';
import './demonstrations.css';

function WindowBar({ product }: { product: string }) {
  return (
    <div className="sd-window">
      <span>{product}</span>
      <span className="sd-kicker">Simulação</span>
    </div>
  );
}

function Example({
  product,
  title,
  children,
  controls,
  result,
  announcement,
}: {
  product: string;
  title: string;
  children: ReactNode;
  controls: ReactNode;
  result: string;
  announcement?: string;
}) {
  return (
    <div className="sd-demo" role="group" aria-label={`Simulação. ${title}`}>
      <WindowBar product={product} />
      <p className="sd-heading">{title}</p>
      <div className="sd-scene" aria-hidden="true">
        {children}
      </div>
      <div className="sd-controls">{controls}</div>
      <p className="sd-feedback" role="status" aria-atomic="true">
        {result}
        {announcement && <span className="sr-only"> {announcement}</span>}
      </p>
    </div>
  );
}

function Choices({
  labels,
  index,
  select,
}: {
  labels: ReactNode[];
  index: number;
  select: (i: number) => void;
}) {
  return (
    <div className="sd-options">
      <i
        aria-hidden="true"
        style={{
          width: `calc((100% + 4px) / ${labels.length} - 4px)`,
          transform: `translateX(calc((100% + 4px) * ${index}))`,
        }}
      />
      {labels.map((label, i) => (
        <button key={i} type="button" aria-pressed={index === i} onClick={() => select(i)}>
          {label}
        </button>
      ))}
    </div>
  );
}

// Fictitious examples. Nothing here contacts a customer or processes a payment.
const followUps = [
  {
    delay: '3 dias',
    purpose: 'Primeiro uso',
    date: '13 mar. 2025',
    question: 'Oi, Ana! Conseguiu conectar a JBL ao celular?',
    reply: 'A JBL não aparece no Bluetooth.',
  },
  {
    delay: '15 dias',
    purpose: 'Dicas de uso',
    date: '25 mar. 2025',
    question: 'Ana, quer dicas para cuidar da sua JBL?',
    reply: 'Como cuido da bateria?',
  },
  {
    delay: '1 ano',
    purpose: 'Aniversário da compra',
    date: '10 mar. 2026',
    question: 'Já faz um ano, Ana! Como está a sua JBL?',
    reply: 'Levo em toda viagem!',
  },
];

function FollowUp() {
  const [step, setStep] = useState(0);
  const current = followUps[step];
  return (
    <div className="sd-demo sd-inbox" role="group" aria-label="Simulação de pós-venda no WhatsApp">
      <WindowBar product="Pós-venda" />
      <div className="sd-workspace">
        <div className="sd-history">
          <div className="sd-purchase">
            <img src="/identity/comercio/jbl-charge-5-vermelha.jpg" alt="" width="64" height="52" loading="lazy" />
            <div>
              <strong>JBL Charge 5</strong>
              <span>Compra em 10 mar. 2025</span>
            </div>
          </div>
          <p>Escolha quando falar com Ana</p>
          <div className="sd-periods">
            {followUps.map(({ delay, purpose }, index) => (
              <button
                type="button"
                key={delay}
                onClick={() => setStep(index)}
                aria-label={`${delay} após a compra. ${purpose}`}
                aria-pressed={step === index}
              >
                <span>{delay}</span>
                <small>{purpose}</small>
                <ChevronRight aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <div className="sd-chat">
          <div className="sd-contact">
            <span aria-hidden="true">A</span>
            <strong>Ana</strong>
            <span><MessageCircle size={15} aria-hidden="true" /> WhatsApp</span>
          </div>
          <div className="sd-transcript" role="status" aria-atomic="true">
            <div key={step}>
              <p className="sd-chat-date">{current.date}</p>
              <p className="sd-outgoing">
                <span className="sr-only">Loja. </span>
                {current.question} <CheckCheck aria-hidden="true" />
              </p>
              <p className="sd-incoming">
                <span className="sr-only">Ana. </span>
                {current.reply}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Shipping() {
  const [express, setExpress] = useState(0);
  const fee = express ? 28 : 12;
  const price = 599;
  const total = price + fee;
  const days = express ? 2 : 5;
  return (
    <Example
      product="Frete"
      title="Compare as opções de entrega"
      controls={<Choices labels={['Normal', 'Expresso']} index={express} select={setExpress} />}
      result={express ? 'Três dias úteis a menos por R$ 16 a mais.' : 'O frete normal economiza R$ 16.'}
      announcement={`Instax Mini 13 roxa. Entrega em ${days} dias úteis. Frete de R$ ${fee}. Total de R$ ${total}.`}
    >
      <div className="sd-summary">
        <div className="sd-ticket">
          <div>
            Instax Mini 13 · Roxa <span>R$ {price}</span>
          </div>
          <div>
            Frete{' '}
            <span className="sd-amount" key={fee}>
              R$ {fee}
            </span>
          </div>
          <div className="sd-total">
            Total{' '}
            <strong className="sd-amount" key={total}>
              R$ {total}
            </strong>
          </div>
        </div>
        <div className="sd-truck" key={express}>
          <Truck strokeWidth={1.65} /> {days} dias úteis
        </div>
      </div>
    </Example>
  );
}

function Compare() {
  const [item, setItem] = useState(0);
  const memory = item ? 16 : 8;
  return (
    <Example
      product="Leitura com IA"
      title="Qual notebook atende ao edital?"
      announcement={`O edital exige no mínimo 16 GB de memória e 512 GB de armazenamento. O modelo escolhido tem ${memory} GB de memória e 512 GB de armazenamento.`}
      controls={<Choices labels={['8 GB de RAM', '16 GB de RAM']} index={item} select={setItem} />}
      result={item ? 'O notebook atende aos dois requisitos.' : 'Faltam 8 GB de memória para atender ao edital.'}
    >
      <div className="sd-summary">
        <div className="sd-document">
          <div className="sd-comparison">
            <span><FileText size={15} /> Edital</span>
            <span>Mínimo</span>
            <span>Modelo</span>
            <span>Memória</span>
            <strong>16 GB</strong>
            <mark key={item}>{memory} GB</mark>
            <span>Armazenamento</span>
            <strong>512 GB</strong>
            <strong>512 GB</strong>
          </div>
          <i key={item} />
        </div>
        <div key={item} className="sd-match" data-issue={!item}>
          {item ? <><CircleCheck /> Atende ao edital</> : <><CircleAlert /> Memória insuficiente</>}
        </div>
      </div>
    </Example>
  );
}

const cover = 144;
const front = -31;

function seeCover(yaw: number) {
  return Math.cos((yaw * Math.PI) / 180) < 0;
}

function turn(yaw: number) {
  const next = seeCover(yaw) ? front : cover;
  return next + 360 * Math.round((yaw - next) / 360);
}

function Engraving() {
  const [name, setName] = useState('Amboni');
  const [yaw, setYaw] = useState(cover);
  const flip = () => setYaw(turn(yaw));
  return (
    <Example
      product="Gravação 3D"
      title="Grave seu nome na tampa"
      controls={
        <div className="sd-personalize">
          <input
            aria-label="Nome para gravar, até 12 caracteres"
            placeholder="Seu nome"
            maxLength={12}
            spellCheck={false}
            autoComplete="off"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (!seeCover(yaw)) flip();
            }}
            onFocus={(e) => e.target.select()}
          />
          <button type="button" className="sd-action" onClick={flip}>
            {seeCover(yaw) ? 'Ver tela' : 'Ver tampa'} <RotateCcw aria-hidden="true" />
          </button>
        </div>
      }
      result="Digite um nome e arraste o notebook para girar."
      announcement={seeCover(yaw) ? 'Tampa à vista.' : 'Tela à vista.'}
    >
      <Notebook name={name} yaw={yaw} setYaw={setYaw} flip={flip} />
    </Example>
  );
}

// Contrast of white lettering against the actual background in each preview.
function contrastWithWhite(background: string) {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const v = parseInt(background.slice(start, start + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05);
}

function Interface() {
  const [tone, setTone] = useState(0);
  const background = tone ? '#106b81' : '#0fa6be';
  const ratio = contrastWithWhite(background);
  const readable = ratio >= 4.5;
  const score = ratio.toFixed(2).replace('.', ',') + ':1';
  return (
    <Example
      product="Contraste"
      title="Compare a leitura do botão"
      controls={<Choices labels={['Azul claro', 'Azul escuro']} index={tone} select={setTone} />}
      result={readable ? 'Supera o mínimo de 4,5:1 para texto comum.' : 'Fica abaixo do mínimo de 4,5:1 para texto comum.'}
      announcement={`O botão Salvar alterações tem contraste de ${score} no computador e no celular.`}
    >
      <div className="sd-screens">
        {['desktop', 'mobile'].map((kind, i) => (
          <div className={'sd-' + kind} key={kind}>
            <div className="sd-caption">{i ? <Smartphone /> : <Monitor />} {i ? 'Celular' : 'Computador'}</div>
            <span className="sd-button-sample" style={{ backgroundColor: background }}>
              Salvar alterações <ArrowRight />
            </span>
          </div>
        ))}
        <div className="sd-score" key={tone} data-ok={readable}>
          {readable ? <CircleCheck /> : <CircleAlert />} {score}
        </div>
      </div>
    </Example>
  );
}

const demos: Partial<Record<Service['example'], ComponentType>> = {
  'isafe-crm': FollowUp,
  'isafe-checkout': Shipping,
  horus: Compare,
  'isafe-b2b': Engraving,
  'amboni-ui': Interface,
};

export default function ProcessGraphic({ service }: { service: Service }) {
  const Demo = demos[service.example];
  return Demo ? <div className="service-stage"><Demo /></div> : null;
}
