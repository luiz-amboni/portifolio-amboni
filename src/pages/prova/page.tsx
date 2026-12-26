import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProofSection from '../home/components/ProofSection';

export default function ProvaPage() {
  return (
    <section className="proof-page" aria-labelledby="proof-title">
      <div className="shell">
        <p className="proof-kicker">Links públicos</p>
        <div className="proof-intro">
          <h1 id="proof-title">Projetos no ar</h1>
          <p>Visite os sites que desenvolvi, explore os componentes e confira o código dos projetos abertos.</p>
        </div>
        <ProofSection />
        <Link className="proof-more" to="/projetos">
          Ver todos os projetos <ArrowRight aria-hidden="true" size={21} />
        </Link>
      </div>
    </section>
  );
}
