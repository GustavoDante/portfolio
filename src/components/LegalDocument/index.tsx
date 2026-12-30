import { ReactNode } from 'react'
import { LegalDocumentContainer } from './styles'

interface LegalDocumentProps {
  title: string
  updatedAt: string
  children: ReactNode
}

export function LegalDocument({
  title,
  updatedAt,
  children,
}: LegalDocumentProps) {
  return (
    <LegalDocumentContainer id="topo" lang="pt-BR">
      <h1>{title}</h1>
      <p className="updated">Última atualização: {updatedAt}</p>
      {children}
    </LegalDocumentContainer>
  )
}
