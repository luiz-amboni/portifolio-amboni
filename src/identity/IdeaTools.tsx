import { useEffect, useState } from 'react';
import { CalendarDays, CheckCheck, MessageCircle, TrendingUp, Zap } from 'lucide-react';
import './idea-tools.css';

function useExampleChoice(active: boolean) {
  const [value, setValue] = useState<number>();
  useEffect(() => {
    if (!active || value !== undefined) return;
    const timer = window.setTimeout(() => setValue(1), 2950);
    return () => window.clearTimeout(timer);
  }, [active, value]);
  return [value ?? 0, setValue] as const;
}

const periods = [
  {
    name: 'Semana',
    labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'],
    values: [690, 950, 850, 1250, 1850, 2270, 1540],
  },
  { name: 'Mês', labels: ['1ª sem.', '2ª sem.', '3ª sem.', '4ª sem.'], values: [6200, 8420, 7090, 9400] },
];

export function Sales({ active }: { active: boolean }) {
  const [selected, choose] = useExampleChoice(active);
  const { values, labels } = periods[selected];
  const peak = Math.max(...values);
  return (
    <div className="idea-sales">
      <div className="idea-summary">
        <span>
          <TrendingUp aria-hidden="true" /> Vendas
        </span>
        <strong key={selected}>R$ {values.reduce((a, b) => a + b, 0).toLocaleString('pt-BR')}</strong>
      </div>
      <div className="idea-period" role="group" aria-label="Período das vendas">
        {periods.map(({ name }, i) => (
          <button key={name} type="button" aria-pressed={i === selected} onClick={() => choose(i)}>
            {name}
          </button>
        ))}
      </div>
      <div className="idea-chart" key={selected}>
        {values.map((v, i) => (
          <div key={labels[i]} className="idea-column">
            <b
              style={{ height: (v / peak) * 100 + '%', animationDelay: i * 60 + 'ms' }}
              data-peak={v === peak}
            >
              <small>{v.toLocaleString('pt-BR')}</small>
            </b>
            <span>{labels[i]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const times = ['10h', '15h'];
export function Reminders({ active }: { active: boolean }) {
  const [selected, choose] = useExampleChoice(active);
  return (
    <div className="idea-sync">
      <div className="idea-schedule">
        <strong>
          <CalendarDays aria-hidden="true" /> Agenda
        </strong>
        <span>Consulta amanhã</span>
        <div role="group" aria-label="Horário da consulta">
          {times.map((time, i) => (
            <button key={time} type="button" aria-pressed={selected === i} onClick={() => choose(i)}>
              {time}
            </button>
          ))}
        </div>
      </div>
      <div className="idea-wire" aria-hidden="true">
        <i key={selected} />
        <Zap />
      </div>
      <div className="idea-notification">
        <strong>
          <MessageCircle aria-hidden="true" />
          Mensagem
        </strong>
        <div key={selected}>
          Sua consulta é amanhã às <b>{times[selected]}.</b> Podemos confirmar?
          <CheckCheck aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
