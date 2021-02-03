import styled, { keyframes } from 'styled-components'
import { theme } from '../../lib'

const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
`

const Spinner2 = styled.div`
  border: 3px solid white; /* Light grey */
  border-top: 3px solid ${theme.BLUE_90}; /* Blue */
  border-radius: 50%;
  width: 25px;
  height: 25px;
  animation: ${rotate} 1s linear infinite;
  margin: 0 auto;
`

export default Spinner2
