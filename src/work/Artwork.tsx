import type { Project } from '../data/projects';

const strokes = Array.from({ length: 17 }, (_, i) => i);

// Graphic studies for work without public interface captures.
function Motif({ slug }: { slug: string }) {
  switch (slug) {
    case 'isafe-checkout':
      return (
        <g transform="rotate(-14)">
          <rect x="-84" y="-70" width="192" height="120" rx="10" fill="#fff2d7" />
          <rect x="-84" y="-51" width="192" height="23" fill="currentColor" />
          <rect x="-115" y="-39" width="192" height="120" rx="10" fill="currentColor" />
          <path d="M-94 57h77m-77-14h48" stroke="white" strokeWidth="4" />
          <circle cx="44" cy="-10" r="14" fill="#ff6135" />
          <circle cx="27" cy="-10" r="14" fill="#ffda7e" opacity=".85" />
        </g>
      );
    case 'sheets-griptape':
      return (
        <g transform="rotate(31)">
          {[-68, 0, 68].map(x => (
            <g key={x} transform={`translate(${x},0)`}>
              <rect x="-29" y="-108" width="58" height="216" rx="29" fill="currentColor" />
              <path d="M-29 6l58-12M-29 17 29 5" stroke="var(--work-bg)" strokeWidth="3" />
              {[-74, -64, 64, 74].map(y => (
                <path key={y} d={`M-8 ${y}h2m12 0h2`} stroke="var(--work-bg)" strokeWidth="2" />
              ))}
            </g>
          ))}
        </g>
      );
    case 'horus':
      return (
        <>
          {strokes.map(i => <ellipse key={i} rx={124 - i * 4} ry={64} transform={`rotate(${(i - 8) * 2})`} />)}
          <circle r="44" fill="currentColor" />
          <circle cx="14" cy="-16" r="10" fill="var(--work-bg)" />
        </>
      );
    case 'marketpulse-br':
      return strokes.map(i => <rect key={i} x={i * 15 - 125} y={32 - i * 6 - Math.cos(i * .8) * 22}
        width="10" height={42 + i * 6 + Math.cos(i * .8) * 22} fill="currentColor" />);
    case 'crm-juridico':
      return strokes.slice(0, 9).map(i => <rect key={i} x="-58" y="-77" width="116" height="154"
        transform={`translate(${(4 - i) * 8},${(i - 4) * 2}) rotate(${i * 4 - 25})`} fill="var(--work-bg)" />);
    default:
      return strokes.map(i => <ellipse key={i} rx="102" ry="41" transform={`rotate(${i * 180 / strokes.length})`} />);
  }
}

export default function Artwork({ project }: { project: Project }) {
  const [screen, ...rest] = project.images ?? [];
  const phone = rest.find(img => img.src.includes('mobile'));
  return (
    <div className={`work-art ${phone ? 'work-pair' : ''}`} data-project={project.slug} aria-hidden="true">
      {screen ? (
        <>
          <img className="work-screen" src={screen.src} alt="" loading="lazy" decoding="async" />
          {phone && <img className="work-phone" src={phone.src} alt="" loading="lazy" decoding="async" />}
        </>
      ) : (
        <svg className="work-motif" viewBox="-165 -120 330 240" fill="none" stroke="currentColor" strokeWidth="1.6">
          <Motif slug={project.slug} />
        </svg>
      )}
    </div>
  );
}
