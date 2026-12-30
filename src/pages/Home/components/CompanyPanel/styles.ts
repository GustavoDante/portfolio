import styled from 'styled-components'
import { mobileBreakpoint } from '../../styles'

export const CompanyText = styled.p`
  max-width: 640px;
  margin-top: 24px;
  font-size: 19px;
  line-height: 1.65;
  color: ${(props) => props.theme.soft};

  @media ${mobileBreakpoint} {
    margin-top: 20px;
    font-size: 17px;
  }
`

export const ServiceList = styled.ul`
  margin-top: 40px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px;

  @media ${mobileBreakpoint} {
    margin-top: 28px;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }
`

export const ServiceItem = styled.li`
  border-top: 1px solid ${(props) => props.theme.line};
  padding-top: 24px;

  & > h3 {
    font-size: 20px;
    font-weight: 700;
    color: ${(props) => props.theme.white};
  }

  & > p {
    margin-top: 8px;
    font-size: 16px;
    line-height: 1.75;
    color: ${(props) => props.theme.soft};
  }
`
