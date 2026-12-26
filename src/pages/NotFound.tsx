import { Link } from 'react-router-dom';
export default function NotFound() {
  return (
    <section className="shell info-page">
      <p className="overline">Erro 404</p>
      <h1 className="ed-title">Página não encontrada.</h1>
      <Link to="/" className="under">
        Voltar ao início
      </Link>
    </section>
  );
}
