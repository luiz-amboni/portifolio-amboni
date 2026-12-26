import { ArrowUp, ArrowUpRight, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../../../constants';
import './contact.css';

function backToTop() {
  document.querySelector<HTMLElement>('header a')?.focus({ preventScroll: true });
  window.scrollTo({
    top: 0,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  });
}

export default function Footer({ onReplay }: { onReplay?: () => void }) {
  return (
    <footer className="site-foot">
      <div className="shell site-foot-inner">
        <div className="site-foot-signature">
          <Link to="/" aria-label="Luiz Amboni · Início">
            <img src="/marca.svg" alt="" width="33" height="24" />
            amboni
          </Link>
          <small>© {new Date().getFullYear()} Luiz Amboni</small>
        </div>
        <nav aria-label="Rodapé">
          <Link to="/#contato">Contato</Link>
          <Link to="/curriculo">Currículo</Link>
          <Link to="/prova">Projetos no ar</Link>
          <Link to="/politica-privacidade">Privacidade</Link>
        </nav>
        <div className="site-foot-profiles">
          <a href={CONTACT_INFO.GITHUB} target="_blank" rel="noopener noreferrer">
            GitHub <ArrowUpRight aria-hidden="true" size={15} />
          </a>
          <a href={CONTACT_INFO.LINKEDIN} target="_blank" rel="noopener noreferrer">
            LinkedIn <ArrowUpRight aria-hidden="true" size={15} />
          </a>
        </div>
        <div className="footer-actions">
          {onReplay && (
            <button type="button" className="replay-film" onClick={onReplay}>
              Rever abertura <RotateCcw aria-hidden="true" size={16} />
            </button>
          )}
          <button type="button" className="foot-up" onClick={backToTop}>
            Voltar ao topo <ArrowUp aria-hidden="true" size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
