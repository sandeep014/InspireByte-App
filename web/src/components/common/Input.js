import React from 'react'
import styled, { css } from 'styled-components'

const MyInput = styled.input`
  font-size: ${props => props.size ? props.size : '20px'};
  border: ${props => props.border ? props.border : '1px solid #ddd'};
  background-color: ${props => props.bg ? props.bg : 'transparent'};
  color: ${props => props.col ? props.col : 'inherit'};
  height: ${props => props.ht ? props.ht : '48.5px'};
  width: ${props => props.wid ? props.wid : '100%'};
  padding: ${props => props.pad ? props.pad : '20px 10px'};;
  border-radius: 5px;
  text-align: ${props => props.ta ? props.ta : 'left'};
  font-weight: ${props => props.weight ? props.weight : '400'};
  margin: ${props => props.marg && props.marg};

  ${props => props.hasFlex && css`
    display: flex;
    flex: 1
  `}

  ${props => props.noBorder && css`
    border: none;
  `}

  ${props => props.borderBottom && css`
    border: 0 none;
    border-radius: 0;
    border-bottom: 1px solid #ddd;
  `}
`

class StyledInput extends React.Component {
  componentDidMount() {
    document.addEventListener('keydown', this.handleKeyDown)
  }

  componentWillUnmount() {
    document.removeEventListener('keydown', this.handleKeyDown)
  }

  handleKeyDown = (e) => {
    const { submit, cancel } = this.props

    // enter key
    if(e.keyCode === 13 && submit) submit()
    // esc key
    if(e.keyCode === 27 && cancel) cancel()
  }

  render () {
    return <MyInput ref={ref => this.input = ref} {...this.props}/>
  }
}

export default StyledInput

// text-decoration: ${props => props.decoration ? props.decoration : 'none'};
// font-style: ${props => props.sty ? props.sty : 'normal'};
