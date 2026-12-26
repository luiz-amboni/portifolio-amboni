import { NotebookBase } from './Notebook';
import './product-shot.css';

export function ProductShot({ step }: { step: number }) {
  return (
    <div className="engrave-film" data-cut={step}>
      <div className="sd-device">
        <NotebookBase />
        <div className="sd-hinge">
          <div className="sd-glass">
            <div className="sd-display">
              <img alt="" src="/marca.svg" />
            </div>
          </div>
          <div className="sd-metal">
            {step > 1 && <span>Amboni</span>}
            {step === 2 && <i className="etch-beam" />}
          </div>
        </div>
      </div>
      {step === 1 && (
        <div className="etch-input">
          <small>Texto da gravação</small>
          <strong>Amboni</strong>
        </div>
      )}
    </div>
  );
}
