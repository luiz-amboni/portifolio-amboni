import {
  ArrowRight, Check, CircleAlert, FileText, Layers3, Laptop, ReceiptText,
  ScanText, ShieldCheck, UserRound,
} from 'lucide-react';
import './data-shots.css';

type StepProps = { step: number };

const invoice = [
  ['Nota fiscal', 'Nº 104'],
  ['Emissão', '12/06'],
  ['Valor', 'R$ 840,00'],
];

function InvoiceData({ visible }: { visible: boolean }) {
  return (
    <div className="ds-values">
      {invoice.map(([name, value]) => (
        <div key={name}>
          <span>{name}</span>
          {visible ? <strong>{value}</strong> : <i />}
        </div>
      ))}
    </div>
  );
}

function Transfer({ step }: StepProps) {
  return (
    <div className="ds-path" key={step}>
      <svg viewBox="0 0 200 200" preserveAspectRatio="none" fill="none">
        {[-68, -34, 0, 34, 68].map((offset) => {
          const d = 'M0 ' + (100 + offset) + ' C55 ' + (100 + offset) +
            ',40 100,100 100 S145 ' + (100 + offset) + ',200 ' + (100 + offset);
          return (
            <g key={offset}>
              <path d={d} />
              {step > 0 && step < 3 && <path className="ds-ray" d={d} pathLength="100" />}
            </g>
          );
        })}
      </svg>
      <div className="ds-hub">
        {step === 3 ? <ShieldCheck /> : step === 2 ? <Check /> : <ArrowRight />}
      </div>
      {step === 1 && (
        <div className="ds-payload">
          {invoice.map(([name, value]) => <span key={name}>{value}</span>)}
        </div>
      )}
      {step === 3 && (
        <>
          <div className="ds-copy"><ReceiptText />104</div>
          <span className="ds-rejected">Cópia<br />ignorada</span>
        </>
      )}
    </div>
  );
}

export function SyncShot({ step }: StepProps) {
  return (
    <div className="ds-shot ds-sync" data-step={step} aria-hidden="true">
      <div className="ds-slip">
        <div className="ds-brand"><ReceiptText />Bling</div>
        <InvoiceData visible />
        <div className="ds-stamp"><Check />{step === 3 ? 'Reenviada' : 'Emitida'}</div>
      </div>
      <Transfer step={step} />
      <div className="ds-board">
        <div className="ds-brand"><Layers3 />Painel</div>
        <InvoiceData visible={step >= 2} />
        <div className="ds-stamp" key={step}>
          {step === 3 ? <><ShieldCheck />1 registro</> : step === 2 ? <><Check />Recebida</> : step === 1 ? 'Recebendo' : 'Aguardando'}
        </div>
      </div>
    </div>
  );
}

function OriginalText() {
  return (
    <div className="ds-source">
      <div className="ds-doc-head"><FileText />Edital <span>Item 01</span></div>
      <div className="ds-sentence">
        Notebook com no mínimo <mark>16 GB de memória</mark> e <mark>512 GB de armazenamento</mark>.
      </div>
      <div className="ds-lines"><i /><i /><i /></div>
      <div className="ds-scan"><ScanText /></div>
    </div>
  );
}

export function ReadShot({ step }: StepProps) {
  return (
    <div className="ds-shot ds-read" data-step={step} aria-hidden="true">
      <OriginalText />
      {step >= 2 && (
        <div className="ds-comparison">
          <div className="ds-table">
            <div className="ds-columns">
              <strong><Laptop />Notebook</strong><span>Edital</span><span>Catálogo</span>
            </div>
            <div className="ds-ok"><span>Armazenamento</span><b>512 GB</b><b>512 GB</b><Check /></div>
            <div className="ds-issue"><span>Memória</span><b>16 GB</b><b>8 GB</b><CircleAlert /></div>
          </div>
          {step === 3 && (
            <div className="ds-review">
              <UserRound />
              <div><b>Para revisão da equipe</b><span>8 GB abaixo do mínimo.</span></div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
