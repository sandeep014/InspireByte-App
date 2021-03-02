import styled, { css } from 'styled-components'

const StyledDiv = styled.div`
  display: ${props => (props.display ? props.display : 'flex')};
  flex: ${props => (props.noFlex ? 0 : 1)};
  justify-content: ${props =>
    props.justifyContent && props.justifyContent};
  align-self: ${props => props.alignSelf && props.alignSelf};
  flex-direction: ${props =>
    props.flexDirection && props.flexDirection};
  align-items: ${props => props.alignItems && props.alignItems};
  width: ${props => props.wid && props.wid};
  padding: ${props => props.pad && props.pad};
  margin: ${props => props.marg && props.marg};
  max-width: ${props => props.maxWid || 'auto'};
  min-height: ${props => props.minHeight && props.minHeight};
  flex-basis: ${window.innerWidth < 769 && '100%'};
  border-radius: ${props => (props.hasRadius ? props.hasRadius : 0)};
  background-blend-mode: multiply;  
  background: url(${props => props.bgImg}) no-repeat;
  background-color: ${props => props.bgColor && props.bgColor};
  height: ${props => props.ht && props.ht};
  flex-wrap: wrap;
  background-size: ${props => props.bgSize && props.bgSize};
  position: ${props => props.position && props.position};

  @media (max-width: 768px) {
    align-items: center;
    padding: 15px 0;
    justify-content: center;
    display: flex;
    flex-flow: row wrap;
    margin: 0;

    button {
      margin: 10px 0;
    }
  }    

`
export default StyledDiv



