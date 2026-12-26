import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
const links = [
  ['Projetos', '/projetos'],
  ['Na prática', '/#na-pratica'],
  ['Serviços', '/especialidades'],
  ['Sobre', '/#sobre'],
  ['Lab', '/lab'],
];

export default function SiteHeader({ onReplay }: { onReplay?: () => void }) {
  const [open, toggle] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  useEffect(() => toggle(false), [location]);
  useEffect(() => {
    if (!open) return;
    const desktop = matchMedia('(min-width:761px)');
    const resized = () => {
      if (desktop.matches) toggle(false);
    };
    desktop.addEventListener('change', resized);
    const elements = document.querySelectorAll<HTMLElement>('#conteudo,.site-foot');
    elements.forEach((el) => (el.inert = true));
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        toggle(false);
        menu.current?.focus();
      }
    };
    addEventListener('keydown', close);
    document.body.classList.add('nav-active');
    return () => {
      desktop.removeEventListener('change', resized);
      elements.forEach((el) => (el.inert = false));
      removeEventListener('keydown', close);
      document.body.classList.remove('nav-active');
    };
  }, [open]);
  return (
    <header className="site-head">
      <div className="shell head-line">
        <Link
          className="brand"
          to="/"
          aria-label="Luiz Amboni · Início"
          onClick={() => {
            toggle(false);
            if (onReplay && !window.scrollY) onReplay();
            else if (location.pathname === '/') window.scrollTo({ top: 0 });
          }}
        >
          <img src="/marca.svg" alt="" width="52" height="38" />
          <span>amboni</span>
        </Link>
        <nav className="nav-wide" aria-label="Principal">
          {links.map(([txt, path]) => (
            <Link
              to={path}
              key={txt}
              aria-current={location.pathname + location.hash === path ? 'page' : undefined}
            >
              {txt}
            </Link>
          ))}
        </nav>
        <div className="head-end">
          <Link to="/#contato" className="pill dark">
            Vamos conversar <ArrowUpRight size={17} />
          </Link>
          <button
            type="button"
            ref={menu}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
            aria-controls="movel"
            className="nav-switch"
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="nav-sheet" id="movel" aria-label="Navegação móvel">
          {[['Início', '/'], ...links, ['Currículo', '/curriculo'], ['Contato', '/#contato']].map(
            ([txt, path]) => (
              <Link key={path} to={path} onClick={() => toggle(false)}>
                {txt}
                <ArrowUpRight />
              </Link>
            ),
          )}
          <a href={'mailto:' + CONTACT_INFO.EMAIL}>{CONTACT_INFO.EMAIL}</a>
        </nav>
      )}
    </header>
  );
}
