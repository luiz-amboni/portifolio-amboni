import { ArrowRight, Check, CircleAlert, Contrast, UserRound } from 'lucide-react';
import './design-shot.css';

// Use the same button and color samples as the contrast experiment in /lab.
function SaveSample() {
  return (
    <span className="dui-action">
      Salvar alterações <ArrowRight />
    </span>
  );
}

function Inspect() {
  return (
    <div className="dui-inspect">
      <span className="dui-ink">Texto branco</span>
      <div className="dui-specimen">
        <SaveSample />
        <i />
        <i />
        <i />
        <i />
      </div>
      <span className="dui-fill">Fundo azul-claro</span>
    </div>
  );
}

function Measure() {
  return (
    <div className="dui-measure">
      <div className="dui-sample">
        <Contrast /> Contraste do texto
      </div>
      <div className="dui-ratio">
        2,91<span>:1</span>
      </div>
      <div className="dui-ruler">
        <i />
      </div>
      <div className="dui-note">
        <CircleAlert /> Abaixo de 4,5:1 para texto comum
      </div>
    </div>
  );
}

function Comparison() {
  return (
    <div className="dui-comparison">
      <div>
        <span>Antes</span>
        <SaveSample />
        <div className="dui-ratio">
          2,91<span>:1</span>
        </div>
      </div>
      <div>
        <span>Depois</span>
        <SaveSample />
        <div className="dui-ratio">
          6,10<span>:1</span>
        </div>
      </div>
    </div>
  );
}

function Devices() {
  return (
    <div className="dui-devices">
      {['desktop', 'phone'].map((device) => (
        <div key={device} className={'dui-' + device}>
          <div className="dui-chrome">
            <i />
          </div>
          <div className="dui-form">
            <div className="dui-person">
              <UserRound /> Perfil
            </div>
            <i />
            <i />
            <SaveSample />
          </div>
        </div>
      ))}
      <div className="dui-verified">
        <Check /> 6,10:1
      </div>
    </div>
  );
}

const frames = [
  [Inspect, 'Botão Salvar alterações com letras brancas sobre azul-claro.'],
  [Measure, 'Contraste de 2,91 para 1, abaixo de 4,5 para 1 em texto comum.'],
  [Comparison, 'Com o azul mais escuro, o contraste passa de 2,91 para 6,10 para 1.'],
  [Devices, 'O botão corrigido aparece no computador e no celular.'],
] as const;

export function DesignShot({ step }: { step: number }) {
  const [Frame, description] = frames[step] ?? frames[0];
  return (
    <div className="design-shot" key={step} role="img" aria-label={description}>
      <Frame />
    </div>
  );
}
