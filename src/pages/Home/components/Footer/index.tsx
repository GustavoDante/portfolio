import { useContext } from 'react'
import { company } from '../../../../config/company'
import { LanguageContext } from '../../../../contexts/LanguageContext'
import { TextLink } from '../../styles'
import { translations } from '../../translations/translations'
import {
  FooterContainer,
  FooterIdentity,
  FooterInner,
  FooterLinks,
  FooterRow,
} from './styles'

export function Footer() {
  const { language } = useContext(LanguageContext)
  const text = translations[language].footer

  return (
    <FooterContainer>
      <FooterInner>
        <FooterRow>
          <FooterIdentity>
            <span>{company.legalName}</span>
            <span>CNPJ {company.cnpj}</span>
            <span>{company.city}</span>
          </FooterIdentity>
          <FooterLinks as="div">
            <TextLink href={`mailto:${company.email}`}>
              {company.email}
            </TextLink>
            <TextLink href={company.phoneHref}>{company.phone}</TextLink>
          </FooterLinks>
        </FooterRow>

        <FooterLinks aria-label={text.legalNav}>
          <TextLink href="/politica-de-privacidade">{text.privacy}</TextLink>
          <TextLink href="/exclusao-de-dados">{text.dataDeletion}</TextLink>
          <TextLink href="/termos-de-uso">{text.terms}</TextLink>
        </FooterLinks>

        <FooterRow>
          <small>
            © {new Date().getFullYear()} {company.professionalName}
          </small>
          <TextLink href="#topo">{text.backToTop} ↑</TextLink>
        </FooterRow>
      </FooterInner>
    </FooterContainer>
  )
}
