import type { ReactNode } from 'react';
import {
  CalendarDays,
  Check,
  CheckCheck,
  Headphones,
  MessageCircle,
  MousePointer2,
  Package,
  ReceiptText,
  ShoppingBag,
  ShoppingCart,
  Truck,
  UserRound,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import './sales-shots.css';

type ShotProps = { step: number };
const camera = 599;
const normal = 12;
const express = 28;

function Panel({
  icon: Icon,
  brand,
  label,
  scene,
  children,
}: {
  icon: LucideIcon;
  brand: string;
  label: ReactNode;
  scene: string;
  children: ReactNode;
}) {
  return (
    <div className={`sx-panel sx-${scene}`}>
      <div className="sx-bar">
        <Icon aria-hidden="true" /> <strong>{brand}</strong>
        <span>{label}</span>
      </div>
      <div className="sx-content">{children}</div>
    </div>
  );
}

function Product({ instax = false }: { instax?: boolean }) {
  const src = instax ? 'instax-mini-13-roxa' : 'jbl-charge-5-vermelha';
  return (
    <div className={`sx-product ${instax ? 'sx-instax' : 'sx-jbl'}`}>
      <img src={`/identity/comercio/${src}.jpg`} alt="" draggable={false} />
    </div>
  );
}

function Verified({ children }: { children: ReactNode }) {
  return (
    <span className="sx-verified">
      <Check aria-hidden="true" /> {children}
    </span>
  );
}

const crm = [
  { scene: 'sale', icon: ReceiptText, brand: 'Bling', label: 'Venda' },
  { scene: 'schedule', icon: CalendarDays, brand: 'CRM', label: 'Pós-venda' },
  { scene: 'conversation', icon: MessageCircle, brand: 'WhatsApp', label: '13 de março' },
  { scene: 'assistance', icon: Headphones, brand: 'CRM', label: 'Fila de atendimento' },
];

function Sale() {
  return (
    <>
      <Product />
      <div className="sx-info">
        <strong>JBL Charge 5</strong>
        <p>
          <UserRound /> Ana
        </p>
        <p>
          <CalendarDays /> 10 de março
        </p>
        <Verified>Enviada ao CRM</Verified>
      </div>
    </>
  );
}

function Calendar() {
  return (
    <>
      <div className="sx-detail">
        <strong>Ana · JBL Charge 5</strong>
        <span>Março</span>
      </div>
      <div className="sx-days">
        {['Compra', '+1 dia', '+2 dias', 'Contato'].map((day, i) => (
          <div key={day}>
            <strong>{10 + i}</strong>
            {day}
          </div>
        ))}
      </div>
      <Verified>Mensagem agendada no WhatsApp</Verified>
    </>
  );
}

// Keep Ana's reply in the same position while her purchase appears above it.
function Conversation({ team }: { team: boolean }) {
  return (
    <>
      {team ? (
        <div className="sx-recap">
          <Product />
          <div>
            <strong>JBL Charge 5</strong>
            <p>Compra de 10 de março</p>
          </div>
        </div>
      ) : (
        <div className="sx-message sx-message-sent">
          <div className="sx-meta">
            <strong>Loja</strong>
            <small>
              09:12 <CheckCheck />
            </small>
          </div>
          Oi, Ana! Conseguiu conectar a JBL ao celular?
        </div>
      )}
      <div className="sx-response">
        {!team && (
          <div className="sx-typing">
            <i />
            <i />
            <i />
          </div>
        )}
        <div className="sx-message sx-message-received" key="reply">
          <div className="sx-meta">
            <strong>Ana</strong>
            {team && (
              <span>
                <MessageCircle /> WhatsApp
              </span>
            )}
            <small>09:14</small>
          </div>
          A JBL não aparece no Bluetooth.
        </div>
      </div>
    </>
  );
}

function Basket() {
  return (
    <Panel
      scene="basket"
      icon={ShoppingBag}
      brand="Loja virtual"
      label={
        <span className="sx-bag">
          <ShoppingCart /> Carrinho <b>1</b>
        </span>
      }
    >
      <Product instax />
      <div className="sx-info">
        <strong>Instax Mini 13</strong>
        <span className="sx-color">Roxa</span>
        <strong>R$ {camera}</strong>
        <div className="sx-add">
          <span>Adicionar</span>
          <span>
            <Check /> Adicionada
          </span>
          <MousePointer2 className="sx-pointer" aria-hidden="true" />
        </div>
      </div>
    </Panel>
  );
}

function Freight() {
  return (
    <Panel scene="freight" icon={Truck} brand="Frete" label="Instax Mini 13">
      <div className="sx-option">
        <i /> <span>Normal</span> <small>5 dias úteis</small> <strong>R$ {normal}</strong>
      </div>
      <div className="sx-option">
        <i /> <span>Expresso</span> <small>2 dias úteis</small> <strong>R$ {express}</strong>
        <MousePointer2 className="sx-pointer" aria-hidden="true" />
      </div>
      <div className="sx-total">
        Total com frete
        <div>
          <strong>R$ {camera + normal}</strong>
          <strong>R$ {camera + express}</strong>
        </div>
      </div>
    </Panel>
  );
}

function Pix() {
  return (
    <Panel scene="pix" icon={Zap} brand="Mercado Pago" label="Pix">
      <div className="sx-charge">
        <div>
          Instax Mini 13 <span>R$ {camera}</span>
        </div>
        <div>
          Expresso <span>R$ {express}</span>
        </div>
        <strong>R$ {camera + express}</strong>
      </div>
      <div className="sx-approval">
        <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true">
          <circle cx="50" cy="50" r="43" pathLength="1" strokeWidth="5" />
          <path d="M29 49L44 64L72 36" pathLength="1" strokeWidth="6" />
        </svg>
        <strong>Pix aprovado</strong>
      </div>
    </Panel>
  );
}

function Order() {
  return (
    <Panel scene="order" icon={ShoppingBag} brand="Shopify" label="Pedido #024">
      <div className="sx-item">
        <Product instax />
        <div>
          <strong>Instax Mini 13</strong>
          <p>Roxa · 1 un.</p>
        </div>
        <Verified>Pago</Verified>
      </div>
      <div className="sx-fulfil">
        <span>
          <Truck /> Expresso
        </span>
        <strong>
          <Package /> A separar
        </strong>
      </div>
    </Panel>
  );
}

// All sample amounts and conversations are local to the illustration.
const shop = [Basket, Freight, Pix, Order];

export function CrmShot({ step }: ShotProps) {
  return (
    <Panel {...(crm[step] ?? crm[0])}>
      {step === 0 ? <Sale /> : step === 1 ? <Calendar /> : <Conversation team={step === 3} />}
    </Panel>
  );
}

export function ShopShot({ step }: ShotProps) {
  const Scene = shop[step] ?? Basket;
  return <Scene key={step} />;
}
