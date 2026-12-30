import { useContext } from 'react'
import { LanguageContext } from '../../contexts/LanguageContext'
import { PrimaryButton } from '../Home/styles'
import { translations } from '../Home/translations/translations'
import {
  NotFoundContainer,
  NotFoundLabel,
  NotFoundText,
  NotFoundTitle,
} from './styles'

export function NotFound() {
  const { language } = useContext(LanguageContext)
  const text = translations[language].notFound

  return (
    <NotFoundContainer id="topo">
      <NotFoundLabel>404</NotFoundLabel>
      <NotFoundTitle>{text.heading}</NotFoundTitle>
      <NotFoundText>{text.text}</NotFoundText>
      <PrimaryButton href="/">{text.home}</PrimaryButton>
    </NotFoundContainer>
  )
}
