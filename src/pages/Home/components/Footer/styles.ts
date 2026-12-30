import styled from 'styled-components'
import { mobileBreakpoint, monoLabel } from '../../styles'

export const FooterContainer = styled.footer`
  border-top: 1px solid ${(props) => props.theme.line};
`

export const FooterInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 32px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  & a {
    font-size: 14px;
    overflow-wrap: anywhere;
  }

  @media ${mobileBreakpoint} {
    padding: 24px 20px;
  }
`

export const FooterRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 32px;

  & > small {
    ${monoLabel}
    font-size: 11px;
    color: ${(props) => props.theme.muted};
  }
`

export const FooterIdentity = styled.address`
  display: flex;
  flex-wrap: wrap;
  gap: 4px 24px;
  font-style: normal;
  font-size: 14px;
  line-height: 1.6;
  color: ${(props) => props.theme.muted};
`

export const FooterLinks = styled.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 0 24px;
`
