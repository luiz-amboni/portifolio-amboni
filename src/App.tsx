import { BrowserRouter, useLocation, useNavigationType } from 'react-router-dom';
import { useLayoutEffect, useEffect, useRef } from 'react';
import { AppRoutes } from './router';
import Opening from './identity/Opening';
import { OpeningContext, useOpening } from './identity/useOpening';
import SiteHeader from './components/SiteHeader';
import Footer from './pages/home/components/Footer';
import { projectBySlug } from './data/projects';
import { CONTACT_INFO } from './constants';

const titles: Record<string, string> = {
  '/': 'Luiz Amboni — Desenvolvedor full stack e designer de produto',
  '/lab': 'Laboratório',
  '/curriculo': 'Currículo',
  '/especialidades': 'Serviços',
  '/projetos': 'Projetos',
  '/prova': 'Projetos no ar',
  '/politica-privacidade': 'Privacidade',
};
function Site() {
  const { pathname, hash, key } = useLocation();
  const type = useNavigationType();
  const opening = useOpening(pathname === '/');
  const history = useRef(new Map<string, number>());
  const last = useRef<{ path: string; hash: string } | null>(null);
  useLayoutEffect(() => {
    const before = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => {
      window.history.scrollRestoration = before;
    };
  }, []);
  useLayoutEffect(() => {
    const before = last.current;
    last.current = { path: pathname, hash };
    // Native hash navigation can reuse the same router key for different sections.
    const scrollKey = key + pathname + hash;
    const saved = history.current.get(scrollKey);
    const currentY = window.scrollY;
    const remember = () => {
      history.current.set(scrollKey, window.scrollY);
    };
    window.addEventListener('scroll', remember, { passive: true });
    history.current.set(scrollKey, currentY);
    let cancelled = false;
    if (type === 'POP' && saved !== undefined) window.scrollTo({ top: saved, behavior: 'instant' });
    else if (before?.path !== pathname || before.hash !== hash || type === 'PUSH') {
      // Keep previously shared links to the commerce walkthrough working.
      const anchor = pathname === '/' && hash === '#isafe' ? 'na-pratica' : hash.slice(1);
      const section = anchor && document.getElementById(anchor);
      if (section) {
        section.scrollIntoView({
          behavior: !before || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        });
        // A deep link can land a line off when the typeface changes widths.
        // Keep the browser's current position once the visitor starts moving.
        if (!before) {
          const initialY = window.scrollY;
          void document.fonts.ready.then(() => {
            if (!cancelled && window.scrollY === initialY && section.isConnected)
              section.scrollIntoView({ behavior: 'instant' });
          });
        }
      } else if (!hash && (before?.path !== pathname || type === 'PUSH')) {
        window.scrollTo({ top: 0, behavior: before?.path === pathname ? 'auto' : 'instant' });
      }
    }
    return () => {
      cancelled = true;
      window.removeEventListener('scroll', remember);
    };
  }, [pathname, hash, key, type]);
  useEffect(() => {
    const name =
      (pathname === '/projetos' && projectBySlug(hash.slice(1))?.name) ||
      titles[pathname] ||
      'Página não encontrada';
    document.title = name + (pathname === '/' ? '' : ' · Luiz Amboni');
    document.querySelector('link[rel=canonical]')?.setAttribute('href', CONTACT_INFO.SITE + pathname);
  }, [pathname, hash]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (isIntersecting) {
            target.setAttribute('data-visible', '');
            observer.unobserve(target);
          }
        });
      },
      { rootMargin: '0px 0px 40px 0px' },
    );
    document.querySelectorAll('[data-reveal]').forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Ir ao conteúdo
      </a>
      {opening.active && <Opening end={opening.end} />}
      <SiteHeader onReplay={pathname === '/' && !hash ? opening.replay : undefined} />
      <main id="conteudo" key={pathname}>
        <OpeningContext.Provider value={opening.active}>
          <AppRoutes />
        </OpeningContext.Provider>
      </main>
      <Footer onReplay={pathname === '/' ? opening.replay : undefined} />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Site />
    </BrowserRouter>
  );
}
