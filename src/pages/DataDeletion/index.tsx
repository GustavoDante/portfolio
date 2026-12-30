import { LegalDocument } from '../../components/LegalDocument'
import { company } from '../../config/company'

export function DataDeletion() {
  return (
    <LegalDocument title="Exclusão de Dados" updatedAt="30 de dezembro de 2026">
      <p>
        Veja como pedir a exclusão dos seus dados pessoais tratados por{' '}
        <strong>{company.legalName}</strong>, CNPJ {company.cnpj}, no site
        gustavodante.com ou no serviço de atendimento via WhatsApp. O pedido é
        gratuito.
      </p>

      <h2>1. Como pedir</h2>
      <p>
        Envie um e-mail para{' '}
        <a
          href={`mailto:${company.email}?subject=${encodeURIComponent(
            'Exclusão de dados',
          )}`}
        >
          {company.email}
        </a>{' '}
        com o assunto “Exclusão de dados”.
      </p>

      <h2>2. O que informar</h2>
      <ul>
        <li>seu nome;</li>
        <li>
          o número de WhatsApp usado na conversa, com DDD, ou o e-mail usado no
          contato;
        </li>
        <li>
          o nome da empresa com quem você conversou, se for o caso, como a
          clínica;
        </li>
        <li>
          o que deseja excluir: todos os dados ou apenas parte deles, como uma
          conversa ou um arquivo.
        </li>
      </ul>
      <p>
        Não envie documentos, senhas nem informações de saúde. Se for preciso
        confirmar que o número ou o e-mail é seu, pediremos apenas o necessário.
      </p>

      <h2>3. Conversas com empresas que usam nosso serviço</h2>
      <p>
        Nessas conversas, a empresa com quem você falou é, em geral, a
        controladora dos dados, e a decisão sobre a exclusão é dela. Você pode
        pedir diretamente a ela ou escrever para nós. Nesse caso, encaminharemos
        o pedido à empresa e executaremos a exclusão nos nossos sistemas
        conforme a orientação dela.
      </p>

      <h2>4. Empresas clientes</h2>
      <p>
        A empresa cliente pode pedir, pelo mesmo e-mail, a desconexão da sua
        conta do WhatsApp Business (WABA) e do seu número e a exclusão dos dados
        mantidos por nós. Informe a razão social, o CNPJ e o número conectado. O
        pedido deve vir de um contato autorizado.
      </p>

      <h2>5. Prazos</h2>
      <ul>
        <li>
          <strong>Confirmação do recebimento:</strong> até 5 dias úteis.
        </li>
        <li>
          <strong>Conclusão:</strong> até 30 dias a partir do recebimento do
          pedido com as informações necessárias. Quando a decisão couber à
          empresa cliente, o prazo conta a partir da orientação dela.
        </li>
        <li>
          <strong>Cópias de segurança:</strong> os dados podem permanecer nelas
          por até 30 dias após a exclusão, até serem substituídas.
        </li>
      </ul>
      <p>Avisaremos você quando o pedido for concluído ou se for negado.</p>

      <h2>6. O que pode ser mantido</h2>
      <p>
        Podemos manter apenas os dados necessários para cumprir obrigação legal
        ou regulatória, como registros fiscais e contratuais, ou para exercer
        direitos em processos. A empresa cliente também pode ter deveres
        próprios de guarda, como os relativos a prontuários de saúde. Se algo
        for mantido, explicaremos o motivo.
      </p>
      <p>
        A exclusão nos nossos sistemas não apaga as mensagens do seu aparelho,
        do aparelho ou dos sistemas da outra pessoa ou empresa, nem os dados
        tratados pela Meta conforme as regras dela.
      </p>

      <h2>7. Mais informações</h2>
      <p>
        Leia a <a href="/politica-de-privacidade">Política de Privacidade</a>{' '}
        para saber quais dados tratamos e quais são seus outros direitos.
      </p>
    </LegalDocument>
  )
}
