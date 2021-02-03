import styled from 'styled-components'

const Overlay = styled.div`
  position: fixed;
  top: 0;
  right: ${props => props.menuOpen ? 0 : '-100vw'};
  width: 100vw;
  height: 100vh;
  z-index: 7;
  background: black;
  opacity: ${props => props.menuOpen ? 0.4 : 0};
  transition: opacity 0.3s;
`

export default Overlay
