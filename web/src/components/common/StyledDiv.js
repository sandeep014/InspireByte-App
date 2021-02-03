import styled, { css } from 'styled-components'

const StyledDiv = styled.div`
  display: flex;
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
  background-color: ${props => props.bgColor && props.bgColor};
  background: url(${props => props.bgImg}) no-repeat;
  height: ${props => props.ht && props.ht};
  flex-wrap: wrap;
  background-size: ${props => props.bgSize && props.bgSize}

  ${window.innerWidth < 769 && css`
    align-items: center;
    padding: 15px 0;
    justify-content: center;
    display: flex;
    margin: 0;

    button {
      margin: 10px 0;
    }
  `}
`
export default StyledDiv



