import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ServiceExplorer from '../../services/ServiceExplorer';

const steps = [
  {
    title: 'Entender a rotina',
    body: 'Peço que você me mostre uma tarefa do início ao fim. Quem recebe o pedido? Onde ficam os dados? O que acontece se alguma etapa falhar?',
  },
  {
    title: 'Definir a primeira entrega',
    body: 'Escolhemos juntos o que resolver primeiro. Registro as telas e integrações necessárias, os critérios para aprovar a entrega e o que pode ficar para depois.',
  },
  {
    title: 'Testar com a equipe',
    body: 'Preparo uma versão de teste com dados de exemplo. A equipe percorre as etapas, confere as exceções e aponta ajustes antes da publicação.',
  },
  {
    title: 'Colocar no ar',
    body: 'Conforme o projeto, configuro a hospedagem, o domínio e o banco de dados. Mostro à equipe como usar o sistema e combinamos o acompanhamento depois da entrega.',
  },
];

export default function EspecialidadesPage() {
  return (
    <>
      <ServiceExplorer detailed />
      <section className="service-process shell" aria-labelledby="service-process-title">
        <div>
          <p className="overline">Processo</p>
          <h2 id="service-process-title" className="ed-title">Como eu trabalho</h2>
          <Link className="under" to="/#contato">
            Conversar sobre um projeto
            <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
        </div>
        <ol>
          {steps.map(({ title, body }, i) => (
            <li key={title}>
              <span aria-hidden="true">0{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
