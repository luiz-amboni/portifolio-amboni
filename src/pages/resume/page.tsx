import { useState } from 'react';
import { ArrowUpRight, Minus, Plus, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO as contact } from '../../constants';
import { projects } from '../../data/projects';
import './resume.css';

const experience = [
  {
    company: 'Autônomo',
    role: 'Desenvolvedor full-stack',
    period: 'jan 2023 — atual',
    location: 'Criciúma, SC · Remoto',
    current: true,
    description:
      'Crio sistemas para clientes e projetos próprios. Desenho interfaces, modelo bancos de dados, desenvolvo APIs e cuido da publicação e do monitoramento das aplicações.',
  },
  {
    company: 'iSafe TechStore',
    role: 'Tecnologia, e-commerce e growth',
    period: 'nov 2024 — atual',
    location: 'Criciúma, SC',
    current: true,
    description:
      'Cuido do catálogo, dos anúncios e das vendas em marketplaces. Desenvolvi o CRM de pós-venda, o checkout da loja e a integração de estoque entre contas do Bling.',
  },
  {
    company: 'Topedindo',
    role: 'Product Designer · UX/UI',
    period: 'set 2023 — mar 2025',
    location: 'Criciúma, SC',
    description:
      'Trabalhei com as equipes de marketing e desenvolvimento para definir fluxos de uso, desenhar interfaces e criar protótipos de alta fidelidade no Figma.',
  },
  {
    company: 'DSG Technology',
    role: 'Trainee em design de produto',
    period: 'jul 2023 — set 2023',
    location: 'Criciúma, SC',
    description: 'Apoiei pesquisas com usuários e a criação de protótipos para testar ideias de produto.',
  },
  {
    company: 'Atualiza Sistemas',
    role: 'Desenvolvedor full-stack',
    period: 'abr 2023 — mai 2023',
    location: 'Criciúma, SC',
    description: 'Desenvolvi aplicações com TypeScript, Java, Node.js e PostgreSQL.',
  },
  {
    company: 'Betha Sistemas',
    role: 'Desenvolvedor',
    period: 'set 2021 — mai 2022',
    location: 'Criciúma, SC',
    description: 'Criei interfaces em HTML, CSS e JavaScript e integrei sistemas por APIs REST.',
  },
  {
    company: 'Softplan',
    role: 'Analista de serviços de TI',
    period: 'out 2020 — set 2021',
    location: 'Florianópolis, SC',
    description: 'Monitorei integrações e rotinas de sistemas com SQL Server e Oracle.',
  },
];

const selectedProjects = projects.filter(({ slug }) =>
  ['isafe-crm', 'isafe-checkout', 'vear-b2g', 'amboni-ui', 'sheets-griptape', 'horus'].includes(slug),
);

const skills = [
  ['Back-end e dados', 'Node.js, Express, Python, FastAPI, APIs REST, PostgreSQL, Prisma e Redis.'],
  ['Front-end e design', 'React, TypeScript, Next.js, Vite, Tailwind CSS, Figma, design systems e acessibilidade (WCAG).'],
  ['Integrações', 'WhatsApp Cloud API, Bling, Shopify, Mercado Pago, PayPal, Frenet, webhooks e n8n.'],
  ['Infraestrutura', 'Docker, Vercel, Git, testes automatizados, migrações de banco versionadas e logs estruturados.'],
];

const courses = [
  ['Imersão Dev com Google Gemini (10ª edição)', 'Alura', '2025'],
  ['IA: Produtividade e Carreira', 'Escola Conquer', '2024'],
  ['UX & Design Thinking: UX nos Negócios', 'Udemy', '2023'],
  ['Formação Completa Python', 'Alura', '2021'],
  ['JavaScript: Interfaces e Herança', 'Alura', '2021'],
  ['Orientação a Objetos e TDD', 'Alura', '2021'],
];

const contacts = [
  { href: `mailto:${contact.EMAIL}`, label: contact.EMAIL },
  { href: contact.WHATSAPP_LINK, label: contact.PHONE, title: 'WhatsApp' },
  { href: contact.LINKEDIN, label: 'LinkedIn' },
  { href: contact.GITHUB, label: 'GitHub' },
  { href: contact.SITE, label: 'Portfólio' },
];

function Experience() {
  const [expanded, setExpanded] = useState(() => experience.map(job => !!job.current));
  const allOpen = expanded.every(Boolean);

  return (
    <section className="resume-section" aria-labelledby="resume-experience">
      <div className="resume-heading">
        <h2 id="resume-experience">Experiência</h2>
        <button
          type="button"
          className="resume-expand resume-screen"
          onClick={() => setExpanded(expanded.map(() => !allOpen))}
        >
          {allOpen ? 'Recolher detalhes' : 'Ver todos os detalhes'}
        </button>
      </div>
      <ol className="resume-list">
        {experience.map((job, index) => {
          const open = expanded[index];
          const panel = `resume-experience-${index}`;
          const Icon = open ? Minus : Plus;
          return (
            <li className="resume-job" key={job.company}>
              <h3>
                <button
                  className="resume-toggle"
                  type="button"
                  aria-expanded={open}
                  aria-controls={panel}
                  onClick={() => setExpanded(items => items.map((value, i) => i === index ? !value : value))}
                >
                  <span className="resume-role">{job.role}</span>
                  <span className="resume-period">{job.period}</span>
                  <span className="resume-company">{job.company} <span>· {job.location}</span></span>
                  <Icon className="resume-screen" size={22} strokeWidth={1.6} aria-hidden="true" />
                </button>
              </h3>
              <p id={panel} className={open ? 'resume-detail' : 'resume-detail resume-collapsed'}>
                {job.description}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default function ResumePage() {
  return (
    <article className="resume shell" aria-labelledby="resume-title">
      <div className="resume-top">
        <p className="resume-kicker">Currículo</p>
        <button type="button" onClick={() => window.print()} className="resume-print resume-screen">
          <Printer size={18} strokeWidth={1.7} aria-hidden="true" />
          Imprimir ou salvar PDF
        </button>
        <span className="resume-paper">01 / 02</span>
      </div>
      <h1 id="resume-title">{contact.NAME}</h1>
      <div className="resume-intro">
        <div>
          <p className="resume-role">{contact.ROLE}</p>
          <p className="resume-location">{contact.LOCATION_SHORT} · Remoto ou híbrido</p>
        </div>
        <p className="resume-lead">
          Desenvolvo sistemas para vendas, atendimento e gestão. Minha experiência em design
          de produto e na operação de uma loja orienta o que construo, do fluxo de pagamento
          à tela que a equipe usa para acompanhar cada pedido.
        </p>
      </div>
      <address className="resume-contacts">
        {contacts.map(({ href, label, title }) => (
          <a
            key={href}
            href={href}
            aria-label={title ? `${title} ${label}` : undefined}
            target={href.startsWith('https:') ? '_blank' : undefined}
            rel="noopener noreferrer"
          >
            <span className="resume-screen">{label}</span>
            <span className="resume-paper">
              {title || href.startsWith('mailto:') ? label : href.replace(/^https:\/\/(www\.)?|\/$/g, '')}
            </span>
            <ArrowUpRight className="resume-screen" size={16} aria-hidden="true" />
          </a>
        ))}
      </address>

      <Experience />

      <div className="resume-more">
        <div className="resume-top resume-paper">
          <p className="resume-kicker">{contact.NAME}</p>
          <span>02 / 02</span>
        </div>
        <section className="resume-section" aria-labelledby="resume-projects">
          <h2 id="resume-projects">Projetos</h2>
          <ul className="resume-list">
            {selectedProjects.map(project => {
              const path = `/projetos#${project.slug}`;
              return (
                <li key={project.slug}>
                  <Link
                    to={path}
                    state={{ openedFromGrid: true }}
                    className="resume-row resume-project resume-screen"
                    aria-haspopup="dialog"
                  >
                    <span className="resume-label">{project.name}</span>
                    <span>{project.tagline}</span>
                    <ArrowUpRight size={20} strokeWidth={1.6} aria-hidden="true" />
                  </Link>
                  <a className="resume-row resume-paper" href={`${contact.SITE}${path}`}>
                    <span className="resume-label">{project.name}</span>
                    <span>{project.tagline}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="resume-section" aria-labelledby="resume-skills">
          <h2 id="resume-skills">Competências</h2>
          <dl className="resume-list">
            {skills.map(([name, description]) => (
              <div className="resume-row" key={name}>
                <dt className="resume-label">{name}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="resume-section" aria-labelledby="resume-education">
          <h2 id="resume-education">Formação</h2>
          <div>
            <div className="resume-degree">
              <h3 className="resume-role">Análise e Desenvolvimento de Sistemas</h3>
              <span className="resume-period">2019 — 2022</span>
              <p>CESUSC · Complexo de Ensino Superior de Santa Catarina · Florianópolis, SC</p>
            </div>
            <h3 className="resume-label resume-courses">Cursos e certificações</h3>
            <ul className="resume-list">
              {courses.map(([name, issuer, year]) => (
                <li className="resume-course" key={name}>
                  <span>{name}</span>
                  <span>{issuer}</span>
                  <span className="resume-period">{year}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="resume-section" aria-labelledby="resume-languages">
          <h2 id="resume-languages">Idiomas</h2>
          <dl className="resume-list">
            <div className="resume-row">
              <dt className="resume-label">Português</dt>
              <dd>Nativo</dd>
            </div>
            <div className="resume-row">
              <dt className="resume-label">Inglês</dt>
              <dd>Intermediário, com leitura técnica avançada</dd>
            </div>
          </dl>
        </section>
      </div>
    </article>
  );
}
