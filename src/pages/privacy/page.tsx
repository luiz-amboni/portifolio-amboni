import { Link } from 'react-router-dom';
import { CONTACT_INFO as me, FORMSPREE_ENDPOINT } from '../../constants';

export default function PrivacyPolicyPage() {
  return (
    <article className="shell info-page">
      <p className="overline">Luiz Amboni</p>
      <h1 className="ed-title">Privacidade</h1>
      <h2>Contato</h2>
      <p>
        Uso os dados que você envia para responder a perguntas, conversar sobre o projeto e preparar
        propostas. Compartilhe apenas o necessário para a conversa.
      </p>
      <h2>Mensagens e serviços externos</h2>
      <p>
        Quando você escolhe o WhatsApp ou o e-mail, o site abre o aplicativo com o texto preparado. Você pode
        editar a mensagem antes de enviar. Esses canais e os sites de terceiros indicados no portfólio têm
        políticas próprias.
      </p>
      {FORMSPREE_ENDPOINT && (
        <p>
          O formulário de contato encaminha nome, endereço de e-mail e informações sobre o projeto pelo
          Formspree quando você escolhe enviar por aqui.
        </p>
      )}
      <h2>Seus dados</h2>
      <p>
        Para consultar, corrigir ou solicitar a exclusão de informações enviadas, fale comigo em{' '}
        <a href={'mailto:' + me.EMAIL}>{me.EMAIL}</a>.
      </p>
      <Link className="under" to="/">
        Voltar ao início
      </Link>
    </article>
  );
}
