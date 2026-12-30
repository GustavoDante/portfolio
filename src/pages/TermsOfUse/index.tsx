import { LegalDocument } from '../../components/LegalDocument'
import { company } from '../../config/company'

export function TermsOfUse() {
  return (
    <LegalDocument title="Termos de Uso" updatedAt="30 de dezembro de 2026">
      <p>
        Estes termos valem para o uso do site gustavodante.com e, no que couber,
        para os serviços prestados por <strong>{company.legalName}</strong>,
        CNPJ {company.cnpj}, com sede em {company.city}.
      </p>

      <h2>1. O site</h2>
      <p>
        O site apresenta o trabalho de {company.professionalName} e os serviços
        da empresa. O acesso é gratuito e não exige cadastro. Não use o site
        para fins ilegais, para tentar acessar áreas sem autorização ou para
        prejudicar seu funcionamento.
      </p>

      <h2>2. Os serviços</h2>
      <p>
        Prestamos serviços de desenvolvimento de software e de integração de
        atendimento via WhatsApp Business Platform. Escopo, preço, prazos e
        suporte são definidos em proposta ou contrato com cada cliente. Se
        houver diferença entre estes termos e o contrato, vale o contrato. As
        informações do site não são uma proposta comercial.
      </p>

      <h2>3. Uso do WhatsApp</h2>
      <p>A empresa cliente que contrata a integração deve:</p>
      <ul>
        <li>
          cumprir os termos e as políticas do WhatsApp Business e da Meta;
        </li>
        <li>
          ter autorização para enviar mensagens aos seus contatos e respeitar
          pedidos para parar de recebê-las;
        </li>
        <li>
          cumprir a LGPD como controladora dos dados, com atenção especial a
          dados de saúde;
        </li>
        <li>proteger os acessos da sua equipe ao painel de atendimento.</li>
      </ul>
      <p>
        O WhatsApp é um serviço da Meta. A disponibilidade, as regras, os preços
        e a aprovação de contas, números e modelos de mensagem dependem dela.
        Marcas de terceiros citadas no site pertencem aos seus donos, e a
        citação não indica parceria nem aprovação.
      </p>

      <h2>4. Propriedade intelectual</h2>
      <p>
        Textos, código e elementos visuais do site pertencem à empresa ou aos
        respectivos donos e não podem ser copiados para fins comerciais sem
        autorização. Os direitos sobre projetos contratados seguem o contrato.
      </p>

      <h2>5. Links e responsabilidade</h2>
      <p>
        O site tem links para páginas de terceiros, que têm regras próprias.
        Buscamos manter o site correto e disponível, mas ele pode ter erros ou
        interrupções. Nada nestes termos exclui responsabilidades que a lei não
        permite excluir.
      </p>

      <h2>6. Privacidade</h2>
      <p>
        O tratamento de dados pessoais está descrito na{' '}
        <a href="/politica-de-privacidade">Política de Privacidade</a>. Para
        pedir a exclusão, veja a página de{' '}
        <a href="/exclusao-de-dados">exclusão de dados</a>.
      </p>

      <h2>7. Alterações, lei e foro</h2>
      <p>
        Podemos atualizar estes termos, e a data da versão atual aparece no
        início da página. Aplica-se a lei brasileira. Fica eleito o foro de{' '}
        {company.city}, sem prejuízo do direito do consumidor de acionar a
        Justiça no seu domicílio.
      </p>

      <h2>8. Contato</h2>
      <p>
        <a href={`mailto:${company.email}`}>{company.email}</a> ou{' '}
        <a href={company.phoneHref}>{company.phone}</a>.
      </p>
    </LegalDocument>
  )
}
