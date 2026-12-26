import { useRef, type KeyboardEvent } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { projectBySlug } from '../data/projects';
import { useSwipe } from '../identity/useSwipe';
import ServiceFilm from './ServiceFilm';
import ProcessGraphic from './ProcessGraphic';
import { services } from './services';
import './services.css';

const links = ['sistemas', 'lojas', 'integracoes', 'ia', '3d', 'design', 'seguranca'];

export default function ServiceExplorer({ detailed = false }: { detailed?: boolean }) {
  const { pathname, search, hash, state } = useLocation();
  const navigate = useNavigate();
  const requested = links.indexOf(new URLSearchParams(search).get('servico') ?? '');
  const current: number =
    requested >= 0
      ? requested
      : Number.isInteger(state?.serviceIndex) && services[state.serviceIndex]
        ? state.serviceIndex
        : 0;
  const tabs = useRef<HTMLDivElement>(null);
  const selected = services[current];
  const project = projectBySlug(selected.example);
  const Heading = detailed ? 'h1' : 'h2';
  const swipe = useSwipe((direction) => select(current + direction));

  function select(index: number) {
    if (index === current || !services[index]) return;
    // Keep the selected service on return from a project, without adding a history entry per tab.
    const query = new URLSearchParams(search);
    query.set('servico', links[index]);
    navigate(
      { pathname, search: query.toString(), hash },
      { replace: true, state: { ...state, serviceIndex: index }, preventScrollReset: true },
    );
  }

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const buttons = tabs.current?.querySelectorAll('button');
    if (!buttons) return;
    // Match the rendered grid. On a phone, up and down go to the same column in the other row.
    const row = Array.from(buttons).findIndex((button) => button.offsetTop !== buttons[0].offsetTop);
    const stride = row > 0 ? row : 1;
    // On a small screen, the last tab fills its own row.
    const vertical = (delta: 1 | -1) => {
      if (row < 0) return index + delta;
      const nextRow = Math.floor(index / stride) + delta;
      const rows = Math.ceil(buttons.length / stride);
      return Math.min(buttons.length - 1, ((nextRow + rows) % rows) * stride + (index % stride));
    };
    const next = {
      ArrowRight: index + 1,
      ArrowLeft: index - 1,
      ArrowDown: vertical(1),
      ArrowUp: vertical(-1),
      Home: 0,
      End: services.length - 1,
    }[event.key];
    if (typeof next !== 'number') return;
    event.preventDefault();
    const target = (next + services.length) % services.length;
    buttons[target].focus();
    select(target);
  }

  return (
    <section
      id="servicos"
      className={detailed ? 'services services-detail' : 'services'}
      aria-labelledby="services-title"
    >
      <div className="shell">
        <div className="services-head">
          <Heading id="services-title">Serviços</Heading>
          <Link
            to={
              detailed
                ? '/?servico=' + links[current] + '#contato'
                : '/especialidades?servico=' + links[current]
            }
            state={detailed ? undefined : { serviceIndex: current }}
          >
            {detailed ? 'Falar do projeto' : 'Como eu trabalho'}
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
        <div className="services-tabs" ref={tabs} role="tablist" aria-label="Escolha um serviço" {...swipe}>
          {services.map(({ example, icon: Icon, label }, i) => (
            <button
              type="button"
              key={example}
              role="tab"
              id={`service-tab-${example}`}
              aria-controls={`service-${example}`}
              aria-selected={i === current}
              tabIndex={i === current ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(event) => moveFocus(event, i)}
            >
              <Icon aria-hidden="true" strokeWidth={1.55} />
              {label}
            </button>
          ))}
        </div>
        {services.map((service, i) => (
          <div
            className="service-studio"
            key={service.example}
            hidden={current !== i}
            role="tabpanel"
            id={`service-${service.example}`}
            aria-labelledby={`service-tab-${service.example}`}
          >
            {i === current && (
              <>
                <ServiceFilm
                  detailed={detailed}
                  service={selected}
                  selectNext={(direction) => select(current + direction)}
                />
                {detailed && (
                  <div className="service-details">
                    <div className="service-scope">
                      <h2>{selected.title}</h2>
                      <p>{selected.description}</p>
                      <p>{selected.scope}</p>
                      {project && (
                        <details className="service-tools">
                          <summary>
                            Tecnologias usadas <Plus size={18} aria-hidden="true" />
                          </summary>
                          {project.stack.join(' · ')}
                        </details>
                      )}
                    </div>
                    <ProcessGraphic service={selected} />
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
