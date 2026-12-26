import { useId } from 'react';
import {
  BellRing,
  Check,
  CircleCheck,
  CircleX,
  Fingerprint,
  KeyRound,
  Landmark,
  LockKeyhole,
  MousePointer2,
  Package,
  Smartphone,
  UserRound,
  UserRoundCheck,
} from 'lucide-react';
import './security-shot.css';

const chapters = [
  { emblem: Fingerprint, heading: 'Entrada na loja', time: '14:30', result: 'Acesso liberado' },
  { emblem: UserRoundCheck, heading: 'Permissões', time: '14:31', result: 'Acesso limitado' },
  { emblem: LockKeyhole, heading: 'Dados bancários', time: '14:32', result: 'Alteração bloqueada' },
  { emblem: BellRing, heading: 'Alerta ao gestor', time: '14:32', result: 'Bloqueio registrado' },
];

function Emblem({ step }: { step: number }) {
  const paint = useId();
  const Symbol = chapters[step].emblem;
  return (
    <div className="guard-badge">
      <svg viewBox="0 0 140 156" fill="none" className="guard-glass">
        <defs>
          <linearGradient id={paint} x1="0" y1="0" x2="0.85" y2="1">
            <stop stopColor="#fff" />
            <stop offset=".22" stopColor="currentColor" />
            <stop offset=".56" stopColor="currentColor" stopOpacity=".18" />
            <stop offset=".97" stopColor="currentColor" />
          </linearGradient>
        </defs>
        <path
          d="M8 32Q8 25 16 24Q40 20 65 6Q70 3 75 6Q100 20 124 24Q132 25 132 32V69Q132 120 75 151Q70 154 65 151Q8 120 8 69Z"
          stroke={`url(#${paint})`}
          strokeWidth="3"
          fill={`url(#${paint})`}
          fillOpacity=".54"
        />
        <path
          d="M16 32Q44 28 70 13Q96 28 124 32V69Q124 114 70 144Q16 114 16 69Z"
          stroke="currentColor"
          fill="#081736"
          fillOpacity=".62"
        />
        <path d="M16 32Q44 28 70 13V144Q16 114 16 69Z" fill="currentColor" fillOpacity=".09" />
      </svg>
      <Symbol className="guard-icon" key={step} />
    </div>
  );
}

export function SecurityShot({ step }: { step: number }) {
  const { heading, time, result } = chapters[step];
  const blocked = step === 2;
  return (
    <div className="guard" data-step={step} aria-hidden="true">
      <div className="guard-radar">
        <Emblem step={step} />
      </div>
      <div className="guard-sheet">
        <div className="guard-owner">
          <UserRound />
          {step === 3 ? 'Gestor' : 'Atendente'}
          <span>{time}</span>
        </div>
        <div className="guard-body" key={step}>
          <strong>{heading}</strong>
          {step === 0 && (
            <>
              <div className="guard-row">
                <KeyRound /> Senha correta <CircleCheck />
              </div>
              <div className="guard-row">
                <Smartphone /> Aprovado no celular <CircleCheck />
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <div className="guard-row">
                <Package /> Ver pedidos <CircleCheck />
              </div>
              <div className="guard-row guard-denied">
                <Landmark /> Alterar conta <CircleX />
              </div>
            </>
          )}
          {blocked && (
            <div className="guard-edit">
              <Landmark /> Alterar conta
              <MousePointer2 className="guard-pointer" />
            </div>
          )}
          {step === 3 && <p>O atendente tentou alterar a conta bancária da loja.</p>}
        </div>
        <div className="guard-status" key={result}>
          {blocked ? <LockKeyhole /> : <Check />} {result}
        </div>
      </div>
    </div>
  );
}
