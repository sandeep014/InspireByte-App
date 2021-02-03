import React from 'react'
import styled, { css } from 'styled-components'
import { Text, Container } from '../'
import { theme } from '../../lib'

const Wrapper = styled.div`
  position: relative;

  .dropdown {
    display: none;
  }

  &:hover {
    .dropdown {
      display: block;
    }
  }
`

const Options = styled.div`
  position: absolute;
  border: 1px solid #ddd;
  border-radius: 4px;
  background-color: #fff;
  opacity: 2;
  max-height: 400px;
  overflow: scroll;
  z-index: ${props => props.zIndex ? props.zIndex : '2'};

  ${props => props.align === 'right' && css`
    left: 100%;
    top: 0;
  `};

  ${props => props.align === 'top' && css`
    bottom: 100%;
  `};

  ${props => props.align === 'left' && css`
    right: 100%;
    top: 0;
  `};
`

const Option = styled.div`
  cursor: pointer;
  padding: 5px 20px;
  min-width: 100px;
  &:hover {
    background-color: ${theme.BLUE_15};
    p { color: white; }
  }
` 

class Dropdown extends React.Component {
  constructor(props) {
    super(props)
    const { selected } = props

    this.state = {
      selected
    }
  }

  selectOption = (opt) => {
    const { clickOption } = this.props
    this.setState({ selected: opt })

    const elem = document.getElementsByClassName('dropdown')[0]

    elem.style.display = 'none'

    setTimeout(() => {
      elem.style.display = null
    }, 10)

    clickOption(opt)
  }

  render() {
    const { align, text, options } = this.props
    const { selected } = this.state

    return (
      <Wrapper>
        <Container hasFlex contentJustify='flex-end'>
          <Text marg='0 5px 0 0' weight='500'>{text}</Text>
          <Text
            weight='600'
            col={selected ? theme.BLUE_15 : theme.GRAY_2}
          >
            {selected ? selected : 'None'}
          </Text>
        </Container>

        <Options
          className='dropdown' position='top'
          onClick={this.hideDropdown}
          align={align}
        >
          {options.map((x, i) => (
            <Option
              onClick={() => this.selectOption(x)}
              key={i}
            >
              <Text>{x}</Text>
            </Option>
          ))}
        </Options>
      </Wrapper>
    )
  }
}

export default Dropdown
