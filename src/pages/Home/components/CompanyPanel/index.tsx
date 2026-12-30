import { useContext } from 'react'
import { LanguageContext } from '../../../../contexts/LanguageContext'
import { SectionTitle } from '../../styles'
import { translations } from '../../translations/translations'
import { CompanyText, ServiceItem, ServiceList } from './styles'

export function CompanyPanel() {
  const { language } = useContext(LanguageContext)
  const text = translations[language].company

  return (
    <>
      <SectionTitle>{text.heading}</SectionTitle>
      <CompanyText>{text.text}</CompanyText>
      <ServiceList>
        {text.services.map((service) => (
          <ServiceItem key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </ServiceItem>
        ))}
      </ServiceList>
    </>
  )
}
