import { useEffect, useId, useState } from 'react';
import { Check, Eye, LockKeyhole } from 'lucide-react';
import { reduce } from './useOpening';
import './idea-protection.css';

function AccessShield({ manager }: { manager: boolean }) {
  const id = useId();
  const shape = 'M110 31 Q137 49 175 55 V100 Q175 153 110 188 Q45 153 45 100 V55 Q83 49 110 31Z';
  const Badge = manager ? Eye : LockKeyhole;
  return (
    <div className="idp-shield" aria-hidden="true">
      <svg viewBox="0 0 220 220" fill="none">
        <defs>
          <linearGradient id={id} x1=".18" y1="0" x2=".82" y2="1">
            <stop stopColor="#fff" />
            <stop offset=".21" stopColor="currentColor" />
            <stop offset=".47" stopColor="#2962ac" />
            <stop offset=".75" stopColor="currentColor" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <linearGradient id={id + '-core'} x1="0" y1="0" x2=".25" y2="1">
            <stop stopColor="currentColor" stopOpacity=".6" />
            <stop offset=".65" stopColor="#173669" stopOpacity=".35" />
            <stop offset="1" stopColor="currentColor" stopOpacity=".29" />
          </linearGradient>
        </defs>
        <g stroke="currentColor">
          <circle cx="110" cy="110" r="100" opacity=".24" strokeDasharray="1 5" strokeWidth="4" />
          <circle cx="110" cy="110" r="89" opacity=".26" />
          <g className="idp-orbit">
            <circle cx="110" cy="110" r="89" strokeDasharray="51 229" strokeWidth="2" />
            <circle cx="199" cy="110" r="3" fill="#fff" />
            <circle cx="21" cy="110" r="3" fill="#fff" />
          </g>
        </g>
        <path d={shape} stroke={`url(#${id})`} fill={`url(#${id}-core)`} strokeWidth="4" />
        <path d={shape} transform="translate(13.2 13.2) scale(.88)" stroke="currentColor" />
        <path d="M110 31V188Q45 153 45 100V55Q83 49 110 31Z" fill="#fff" opacity=".1" />
      </svg>
      <Badge className="idp-glyph" key={String(manager)} />
    </div>
  );
}

export default function IdeaProtection({ active }: { active: boolean }) {
  const [manager, setManager] = useState(false);
  const [manual, setManual] = useState(false);
  useEffect(() => {
    if (!active || manual || manager) return;
    const motion = matchMedia(reduce);
    if (motion.matches) return;
    const timer = window.setTimeout(() => {
      if (!motion.matches) setManager(true);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [active, manual, manager]);

  return (
    <div className="idp" data-active={active} data-manager={manager}>
      <AccessShield manager={manager} />
      <div className="idp-permissions">
        <strong>Acesso por perfil</strong>
        <div
          className="idp-switch"
          role="group"
          aria-label="Escolha o perfil de acesso"
          onFocus={() => setManual(true)}
        >
          {['Equipe', 'Gestor'].map((role, i) => (
            <button
              type="button"
              key={role}
              aria-pressed={manager === (i === 1)}
              onClick={() => {
                setManual(true);
                setManager(i === 1);
              }}
            >
              {role}
            </button>
          ))}
        </div>
        <div className="idp-field">
          Escala{' '}
          <span>
            <Check /> Visível
          </span>
        </div>
        <div className="idp-field" aria-live={manual ? 'polite' : 'off'} aria-atomic="true">
          Salários
          <span key={String(manager)}>
            {manager ? (
              <>
                <Check /> Visível
              </>
            ) : (
              <>
                <LockKeyhole /> Restrito
              </>
            )}
          </span>
        </div>
      </div>
    </div>
  );
}
