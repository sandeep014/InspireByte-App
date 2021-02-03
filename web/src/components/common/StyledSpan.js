import styled from 'styled-components'

import { theme } from '../../lib'

const StyledSpan = styled.span`
  color: ${props => (props.col ? props.col : theme.BLUE_90)};
  margin: ${props => (props.marg ? props.marg : 0)};
  font-size: ${props => (props.size ? props.size : '15px')};
  font-weight: ${props => (props.weight ? props.weight : '400')};
`

export default StyledSpan





