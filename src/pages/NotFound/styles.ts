import styled from 'styled-components'
import { mobileBreakpoint, monoLabel } from '../Home/styles'

export const NotFoundContainer = styled.main`
  max-width: 1200px;
  min-height: 60vh;
  margin: 0 auto;
  padding: 96px 32px;

  @media ${mobileBreakpoint} {
    padding: 64px 20px;
  }
`

export const NotFoundLabel = styled.div`
  ${monoLabel}
  margin-bottom: 16px;
  color: ${(props) => props.theme.muted};
`

export const NotFoundTitle = styled.h1`
  font-size: 48px;
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: ${(props) => props.theme.white};
  text-wrap: balance;

  @media ${mobileBreakpoint} {
    font-size: 32px;
  }
`

export const NotFoundText = styled.p`
  max-width: 520px;
  margin: 24px 0 36px;
  font-size: 17px;
  line-height: 1.65;
  color: ${(props) => props.theme.soft};
`
