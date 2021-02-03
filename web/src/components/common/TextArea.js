import React from 'react'
import styled, { css } from 'styled-components'

const TextArea = styled.textarea`
  font-size: ${props => props.size ? props.size : '16px'};
  border: ${props => props.border ? props.border : '1px solid #ddd'};
  background-color: ${props => props.bg ? props.bg : 'transparent'};
  color: ${props => props.col ? props.col : 'inherit'};
  width: 100%;

  ${props => props.hasFlex && css`
    display: flex;
    flex: 1;
  `};
`
class StyledTextArea extends React.Component {
  componentDidMount() {
    document.addEventListener('keydown', this.handleKeyDown)

    // focus on last character
    const valueLength = this.input.value.length
    this.input.setSelectionRange(valueLength, valueLength)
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
    return <TextArea ref={ref => this.input = ref} {...this.props}/>
  }
}

export default StyledTextArea
