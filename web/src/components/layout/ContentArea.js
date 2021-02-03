import styled from 'styled-components'

const ContentArea = styled.main`
  margin-top: 50px;
  width: ${props => props.open ? '75vw' : '100vw'};
  justify-content: center;
  display: flex;
  transition: width 0.3s;
`

export default ContentArea
