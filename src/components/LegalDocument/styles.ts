import styled from 'styled-components'
import { mobileBreakpoint, monoLabel } from '../../pages/Home/styles'

export const LegalDocumentContainer = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 72px 32px 96px;
  font-size: 17px;
  line-height: 1.75;
  color: ${(props) => props.theme.soft};
  overflow-wrap: anywhere;

  & > * {
    max-width: 760px;
  }

  h1,
  h2,
  h3 {
    color: ${(props) => props.theme.white};
    letter-spacing: -0.02em;
    text-wrap: balance;
  }

  h1 {
    font-size: 48px;
    font-weight: 800;
    line-height: 1.1;
  }

  h2 {
    margin-top: 48px;
    font-size: 26px;
    font-weight: 700;
    line-height: 1.25;
  }

  h3 {
    margin-top: 28px;
    font-size: 19px;
    font-weight: 700;
    line-height: 1.35;
  }

  p,
  ul,
  address {
    margin-top: 16px;
  }

  ul {
    padding-left: 22px;
    list-style: disc;
  }

  li {
    margin-top: 8px;

    &::marker {
      color: ${(props) => props.theme.muted};
    }
  }

  strong {
    font-weight: 600;
    color: ${(props) => props.theme.text};
  }

  address {
    font-style: normal;
  }

  a {
    color: ${(props) => props.theme.text};
    text-decoration: underline;
    text-decoration-color: ${(props) => props.theme.muted};
    text-underline-offset: 4px;

    &:hover {
      text-decoration-color: ${(props) => props.theme.text};
    }
  }

  & > .updated {
    ${monoLabel}
    margin-top: 16px;
    margin-bottom: 32px;
    color: ${(props) => props.theme.muted};
  }

  @media ${mobileBreakpoint} {
    padding: 48px 20px 64px;
    font-size: 16px;

    h1 {
      font-size: 32px;
    }

    h2 {
      margin-top: 40px;
      font-size: 22px;
    }

    h3 {
      font-size: 18px;
    }
  }
`
