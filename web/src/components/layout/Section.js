import React from 'react'
import styled, { css } from 'styled-components'

const StyledSection = styled.section`
  padding: ${props => (props.pad ? props.pad : '70px 0')};
  background: url(${props => props.bgImg}) no-repeat;
  background-size: cover;
  padding: ${props => props.pad && props.pad};
  background-color: ${props => props.bgColor && props.bgColor};
  margin: ${props => props.marg && props.marg};
  justify-content: ${props =>
    props.justifyContent ? props.justifyContent : 'flex-start'};
  align-items: ${props => props.alignItems && props.alignItems};
  min-height: ${props => (props.minHt ? props.minHt : 'auto')};
  position: relative;
  background-blend-mode: multiply;

  ${window.innerWidth < 769 && css`
    justify-content: center;
    padding: 0 15px;
    margin-bottom: 0;
  `}
`

const SectionContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  flex-direction: ${props => props.flexDirection && props.flexDirection};
  justify-content: ${props =>
    props.justifyContent ? props.justifyContent : 'flex-start'};
  align-items: ${props => props.alignItems && props.alignItems};
  margin: 0 auto;
  max-width: ${props => props.maxWid || '1440px'};
`

const Section = props => (
  <StyledSection id={props.id} {...props}>
    <SectionContainer {...props}>{props.children}</SectionContainer>
  </StyledSection>
)

export default Section
