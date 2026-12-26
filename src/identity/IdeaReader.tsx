import { Check, Sparkles } from 'lucide-react';
import './idea-reader.css';

const receipt = [
  { label: 'Data', value: '12/03/2026' },
  { label: 'Total', value: 'R$ 148,90' },
];

export default function IdeaReader({ active }: { active: boolean }) {
  return (
    <div
      className="idea-reader"
      data-active={active}
      role="img"
      aria-label="Exemplo de leitura por IA. A data e o total do recibo são preenchidos automaticamente no formulário."
    >
      <div className="idea-reader-page" aria-hidden="true">
        <div className="idea-reader-paper">
          <strong>Recibo</strong>
          <span>{receipt[0].value}</span>
          <i className="idea-reader-lines" />
          <span>{receipt[1].value}</span>
          <i className="idea-reader-code" />
        </div>
        <div className="idea-reader-scan">
          <i />
        </div>
      </div>
      <div className="idea-reader-link" aria-hidden="true">
        <i />
        <i />
        <Sparkles />
      </div>
      <div className="idea-reader-form" aria-hidden="true">
        <strong>Leitura por IA</strong>
        {receipt.map(({ label, value }) => (
          <div className="idea-reader-field" key={label}>
            <span>{label}</span>
            <b>{value}</b>
            <Check />
          </div>
        ))}
      </div>
    </div>
  );
}
