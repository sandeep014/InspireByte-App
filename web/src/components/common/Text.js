import styled, { css } from 'styled-components'
import { theme } from '../../lib'

const Text = styled.p`
  color: ${props => (props.col ? props.col : theme.BLUE_90)};
  margin: ${props => (props.marg ? props.marg : 0)};
  font-size: ${props => (props.size ? props.size : '15px')};
  font-weight: ${props => (props.weight ? props.weight : '400')};
  text-align: ${props => (props.ta ? props.ta : 'left')};
  cursor: ${props => props.pointer && 'pointer'};
  font-style: ${props => (props.fontStyle ? props.fontStyle : 'normal')};
  line-height: ${props => props.lineHeight && props.lineHeight};
  opacity: ${props => props.opacity && props.opacity};
  position: ${props => props.pos && props.pos};
  max-width: ${props => props.maxWid || 'auto'};

  ${window.innerWidth < 769 && css`
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 0 10px 0;
    text-align: center;
  `}

  ${props =>
    props.wid &&
    css`
      width: ${props.wid};
      text-overflow: ellipsis;
    `};
`

export default Text
