import { ReactNode } from 'react'
import { company } from '../config/company'
import { DataDeletion } from '../pages/DataDeletion'
import { NotFound } from '../pages/NotFound'
import { PrivacyPolicy } from '../pages/PrivacyPolicy'
import { TermsOfUse } from '../pages/TermsOfUse'

export interface StaticPage {
  path: string
  fileName: string
  title: string
  description: string
  element: ReactNode
  noIndex?: boolean
}

export const legalPages: StaticPage[] = [
  {
    path: '/politica-de-privacidade',
    fileName: 'politica-de-privacidade.html',
    title: `Política de Privacidade | ${company.professionalName}`,
    description: `Como a ${company.legalName} (${company.professionalName}) trata dados pessoais no site e na integração de atendimento com a WhatsApp Business Platform, conforme a LGPD.`,
    element: <PrivacyPolicy />,
  },
  {
    path: '/exclusao-de-dados',
    fileName: 'exclusao-de-dados.html',
    title: `Exclusão de Dados | ${company.professionalName}`,
    description: `Como pedir a exclusão dos seus dados pessoais tratados pela ${company.legalName} no site e no atendimento via WhatsApp: canal, informações necessárias e prazos.`,
    element: <DataDeletion />,
  },
  {
    path: '/termos-de-uso',
    fileName: 'termos-de-uso.html',
    title: `Termos de Uso | ${company.professionalName}`,
    description: `Termos de uso do site e dos serviços de desenvolvimento de software e integração com a WhatsApp Business Platform prestados pela ${company.legalName}.`,
    element: <TermsOfUse />,
  },
]

export const notFoundPage: StaticPage = {
  path: '/404',
  fileName: '404.html',
  title: `Página não encontrada | ${company.professionalName}`,
  description: `A página procurada não existe. Volte para a página inicial de ${company.professionalName}.`,
  element: <NotFound />,
  noIndex: true,
}

export const staticPages: StaticPage[] = [...legalPages, notFoundPage]
