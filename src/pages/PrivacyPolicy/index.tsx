import { LegalDocument } from '../../components/LegalDocument'
import { company } from '../../config/company'

export function PrivacyPolicy() {
  return (
    <LegalDocument
      title="Política de Privacidade"
      updatedAt="30 de dezembro de 2026"
    >
      <p>
        Esta política explica como tratamos dados pessoais no site{' '}
        <a href={company.siteUrl}>gustavodante.com</a> e no serviço de
        integração de atendimento com a WhatsApp Business Platform, conforme a
        Lei Geral de Proteção de Dados (Lei nº 13.709/2018, a LGPD).
      </p>

      <h2>1. Quem é o responsável</h2>
      <p>
        <strong>{company.legalName}</strong>, inscrita no CNPJ sob o nº{' '}
        {company.cnpj}, com sede em {company.city}. É a empresa por meio da qual{' '}
        {company.professionalName} presta seus serviços.
      </p>
      <p>
        Contato para assuntos de privacidade:{' '}
        <a href={`mailto:${company.email}`}>{company.email}</a> ou{' '}
        <a href={company.phoneHref}>{company.phone}</a>.
      </p>

      <h2>2. Nosso papel em cada situação</h2>
      <ul>
        <li>
          <strong>Somos controladores</strong> dos dados de quem visita este
          site, entra em contato conosco ou contrata nossos serviços.
        </li>
        <li>
          <strong>Somos, em geral, operadores</strong> das conversas de
          WhatsApp. A empresa cliente que usa o serviço, por exemplo uma
          clínica, é a controladora: ela decide por que e como atende seus
          contatos, e nós tratamos os dados em nome dela e conforme suas
          instruções.
        </li>
      </ul>
      <p>
        Se você conversou com uma empresa que usa nosso serviço, a política de
        privacidade dela também se aplica.
      </p>

      <h2>3. Dados que tratamos</h2>
      <h3>No site e no contato comercial</h3>
      <ul>
        <li>
          Dados técnicos de acesso, como endereço IP, navegador, página acessada
          e horário, processados pela hospedagem para entregar o site.
        </li>
        <li>
          Endereço IP e dados do navegador, recebidos pelo Google quando a
          página carrega as fontes usadas no site.
        </li>
        <li>
          Nome, telefone, e-mail e o que você nos escrever ao entrar em contato
          por WhatsApp, e-mail ou telefone. O site não tem formulários nem
          cadastro.
        </li>
      </ul>
      <h3>Na integração com o WhatsApp</h3>
      <ul>
        <li>Nome de perfil e número de telefone de quem conversa.</li>
        <li>Conteúdo das mensagens enviadas e recebidas.</li>
        <li>
          Mídias e arquivos trocados, como imagens, áudios, vídeos e documentos.
        </li>
        <li>
          Metadados das mensagens, como data, hora, identificador e situação de
          envio, entrega e leitura.
        </li>
        <li>
          Identificadores da conta comercial da empresa cliente: a conta do
          WhatsApp Business (WABA) e o número de telefone conectado.
        </li>
        <li>
          Dados de acesso das pessoas da equipe da empresa cliente que usam o
          painel de atendimento, como nome e e-mail.
        </li>
      </ul>

      <h2>4. Para que usamos e com qual base legal</h2>
      <ul>
        <li>
          <strong>Responder contatos e preparar propostas:</strong>{' '}
          procedimentos preliminares a contrato, a pedido do titular (art. 7º,
          V), ou legítimo interesse (art. 7º, IX).
        </li>
        <li>
          <strong>Prestar os serviços contratados e dar suporte:</strong>{' '}
          execução de contrato (art. 7º, V) e, quanto às pessoas que representam
          a empresa cliente, legítimo interesse (art. 7º, IX).
        </li>
        <li>
          <strong>Manter o site no ar e protegê-lo de abusos:</strong> legítimo
          interesse (art. 7º, IX).
        </li>
        <li>
          <strong>Cumprir obrigações fiscais e legais:</strong> obrigação legal
          ou regulatória (art. 7º, II).
        </li>
        <li>
          <strong>Defender direitos em processos:</strong> exercício regular de
          direitos (art. 7º, VI).
        </li>
        <li>
          <strong>
            Receber, organizar, responder e automatizar conversas de WhatsApp:
          </strong>{' '}
          tratamos os dados por conta da empresa cliente. Cabe a ela, como
          controladora, definir a base legal e informar seus contatos.
        </li>
      </ul>
      <p>Não vendemos dados pessoais.</p>

      <h2>5. Dados sensíveis de saúde</h2>
      <p>
        Quando a empresa cliente é da área da saúde, as conversas podem conter
        dados sensíveis, como sintomas, exames, consultas e tratamentos. Nesses
        casos:
      </p>
      <ul>
        <li>
          tratamos esses dados somente para prestar o serviço à empresa cliente;
        </li>
        <li>
          a empresa cliente deve ter uma base legal própria para dados sensíveis
          (art. 11 da LGPD) e respeitar o sigilo profissional;
        </li>
        <li>
          recomendamos pedir e enviar pelo WhatsApp apenas o necessário para o
          atendimento.
        </li>
      </ul>
      <p>
        O canal não substitui consulta e não deve ser usado em casos de
        emergência.
      </p>

      <h2>6. Automação e inteligência artificial</h2>
      <p>
        O atendimento pode usar automações e chatbot com inteligência
        artificial. Quando esses recursos estão ativos, as mensagens necessárias
        para gerar a resposta ou executar a tarefa são processadas pelos
        respectivos fornecedores. Você pode pedir à empresa com quem conversa o
        atendimento por uma pessoa e a revisão de decisões tomadas unicamente de
        forma automatizada que afetem seus interesses.
      </p>

      <h2>7. Com quem compartilhamos</h2>
      <ul>
        <li>
          <strong>Empresa cliente:</strong> acessa as conversas dos seus
          próprios contatos.
        </li>
        <li>
          <strong>Meta:</strong> fornece a WhatsApp Business Platform, por onde
          as mensagens passam, e trata dados conforme seus próprios termos e
          políticas.
        </li>
        <li>
          <strong>Chatwoot:</strong> é o software do painel de atendimento,
          instalado em servidor contratado por nós.
        </li>
        <li>
          <strong>Hospedagem do atendimento:</strong> provedor do servidor,
          localizado no Brasil, onde ficam as conversas.
        </li>
        <li>
          <strong>Automação e inteligência artificial:</strong> fornecedores
          usados nos recursos descritos no item 6.
        </li>
        <li>
          <strong>Netlify:</strong> hospeda este site.
        </li>
        <li>
          <strong>Google:</strong> fornece as fontes do site e o nosso serviço
          de e-mail.
        </li>
        <li>
          <strong>Autoridades:</strong> quando houver obrigação legal ou ordem
          válida.
        </li>
      </ul>

      <h2>8. Transferência internacional</h2>
      <p>
        O servidor do painel de atendimento fica no Brasil. Mesmo assim, Meta,
        Netlify, Google e fornecedores de automação ou inteligência artificial
        podem tratar dados em outros países, inclusive nos Estados Unidos. Essas
        transferências devem seguir os mecanismos previstos nos arts. 33 a 36 da
        LGPD. Você pode pedir mais informações pelo nosso contato de
        privacidade.
      </p>

      <h2>9. Por quanto tempo guardamos</h2>
      <ul>
        <li>
          <strong>Conversas e mídias do atendimento:</strong> durante o contrato
          com a empresa cliente, com exclusão em até 30 dias após o fim dele, ou
          antes, se ela determinar.
        </li>
        <li>
          <strong>Cópias de segurança:</strong> até 30 dias.
        </li>
        <li>
          <strong>Contatos comerciais que não viram contrato:</strong> até 12
          meses após a última interação.
        </li>
        <li>
          <strong>Contratos e documentos fiscais:</strong> pelos prazos exigidos
          em lei.
        </li>
      </ul>
      <p>
        A Meta e as empresas clientes seguem prazos próprios para os dados que
        guardam em seus sistemas.
      </p>

      <h2>10. Segurança</h2>
      <p>No serviço de atendimento, adotamos:</p>
      <ul>
        <li>conexão criptografada (HTTPS);</li>
        <li>usuário individual para cada pessoa que acessa o painel;</li>
        <li>verificação em duas etapas nas contas administrativas;</li>
        <li>cópias de segurança criptografadas.</li>
      </ul>
      <p>
        Nenhum sistema é totalmente seguro. Se ocorrer um incidente que possa
        causar risco ou dano relevante, faremos as comunicações exigidas pela
        LGPD. Quando atuarmos como operadores, avisaremos a empresa cliente.
      </p>

      <h2>11. Cookies e armazenamento no navegador</h2>
      <p>
        Este site não usa cookies próprios nem ferramentas de análise ou
        publicidade. Se você trocar o idioma, a escolha fica guardada no seu
        navegador (sessionStorage) e é apagada quando a aba é fechada.
      </p>

      <h2>12. Seus direitos</h2>
      <p>Pela LGPD, você pode pedir:</p>
      <ul>
        <li>confirmação de que tratamos seus dados e acesso a eles;</li>
        <li>correção de dados incompletos, inexatos ou desatualizados;</li>
        <li>
          anonimização, bloqueio ou eliminação de dados desnecessários,
          excessivos ou tratados em desacordo com a lei;
        </li>
        <li>portabilidade, conforme a regulamentação;</li>
        <li>informação sobre com quem compartilhamos seus dados;</li>
        <li>
          eliminação dos dados tratados com consentimento, informação sobre a
          possibilidade de não consentir e revogação do consentimento;
        </li>
        <li>oposição a tratamento feito em desacordo com a lei;</li>
        <li>revisão de decisões unicamente automatizadas.</li>
      </ul>
      <p>
        Escreva para <a href={`mailto:${company.email}`}>{company.email}</a>.
        Para apagar dados, veja a página de{' '}
        <a href="/exclusao-de-dados">exclusão de dados</a>. Se o pedido for
        sobre conversas com uma empresa cliente, procure primeiro essa empresa.
        Se você nos escrever, encaminharemos o pedido a ela. Você também pode
        reclamar à Autoridade Nacional de Proteção de Dados (ANPD).
      </p>

      <h2>13. Alterações desta política</h2>
      <p>
        Podemos atualizar esta política para refletir mudanças no site, nos
        serviços ou na lei. A data da versão atual aparece no início da página.
      </p>
    </LegalDocument>
  )
}
