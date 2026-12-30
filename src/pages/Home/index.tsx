import { useContext, useEffect } from 'react'
import { LanguageContext } from '../../contexts/LanguageContext'
import { useScrollReveal } from '../../utils/useScrollReveal'
import { CompanyPanel } from './components/CompanyPanel'
import { ContactPanel } from './components/ContactPanel'
import { ExperiencePanel } from './components/ExperiencePanel'
import { FeedBackPanel } from './components/FeedBackPanel'
import { Header } from './components/Header'
import { PortfolioPanel } from './components/PortfolioPanel'
import { projects } from './components/PortfolioPanel/projectsData'
import { Section } from './components/Section'
import { TechnologiesPanel } from './components/TechnologiesPanel'
import { HomeContainer } from './styles'
import { translations } from './translations/translations'

export function Home() {
  const { language } = useContext(LanguageContext)
  const text = translations[language]

  useScrollReveal()

  // The browser may resolve "/#section" before React has rendered the target.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <HomeContainer>
      <Header />

      <Section
        id="projetos"
        label={`${text.projects.label} · ${projects.length}`}
      >
        <PortfolioPanel />
      </Section>

      <Section id="sobre" label={text['about-me'].label}>
        <TechnologiesPanel />
      </Section>

      <Section id="carreira" label={text.experiences.label}>
        <ExperiencePanel />
      </Section>

      <Section id="recomendacoes" label={text.feedbacks.label}>
        <FeedBackPanel />
      </Section>

      <Section id="empresa" label={text.company.label}>
        <CompanyPanel />
      </Section>

      <Section id="contato" label={text.contacts.label}>
        <ContactPanel />
      </Section>
    </HomeContainer>
  )
}
