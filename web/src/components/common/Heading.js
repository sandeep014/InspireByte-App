import React from 'react'
import styled, { css } from 'styled-components'

import { theme } from '../../lib'

const StyledHeading = styled.h1`
  color: ${props => (props.col ? props.col : theme.BLACK_5)};
  margin: ${props => (props.marg ? props.marg : 0)};
  font-size: ${props => (props.size ? props.size : '15px')};
  font-weight: ${props => (props.weight ? props.weight : '400')};
  text-align: ${props => (props.ta ? props.ta : 'left')};
  cursor: ${props => props.pointer && 'pointer'};
  font-style: ${props => (props.fontStyle ? props.fontStyle : 'normal')};
  letter-spacing: ${props => props.letterSpacing && props.letterSpacing};
  text-transform: ${props => (props.textTransform ? props.textTransform : 'uppercase')};

  ${window.innerWidth < 769 && css`
    text-align: center;
  `}

  ${props => props.wid && css`
    width: ${props.wid};
    text-overflow: ellipsis;
  `};
`

const Heading = ({ level, ...rest }) => {
  return <StyledHeading as={`h${level}`} {...rest} />
}

Heading.defaultProps = {
  level: 1,
}

export default Heading
