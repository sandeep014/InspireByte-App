import React, { useState, useEffect } from 'react'
import styled, { css } from 'styled-components'

import ArrowDownIcon from '../../assets/ArrowDownIcon'
import { theme } from '../../lib'

const ItemWrapper = styled.div`
  padding: 20px 30px;
  margin-bottom: 20px;
  min-width: 300px;
  transition: height 0.3s;
  background: white;
  box-shadow: 0px 5px 10px rgba(0, 0, 0, 0.05);
  border-radius: 4px;
  max-width: 600px;
  cursor: pointer;
`
const Question = styled.h3`
  color: ${props => (props.isActive ? theme.BLUE_1 : theme.BLACK_5)};
  transition: color 0.3s;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 0;
  font-size: 18px;

  svg {
    transform: ${props => props.isActive ? 'rotate(180deg)' : 'rotate(360deg)'};
    transition: all 0.5s;
  }
`

const Answer = styled.div`
  height: ${props => (props.isActive ? props.height : '0px')};
  overflow: hidden;
  font-size: 18px;
  color: ${theme.GRAY_9};
  margin-top: ${props => props.isActive && '15px'};
  transition: all 0.3s;
`

function AccordionItem({ isActive, item, idx, key }) {
  const [height, setHeight] = useState(0)

  useEffect(() => {
    if (isActive) {
      let { scrollHeight } = document.getElementById(`item-${idx}`)
      setHeight(isActive ? `${scrollHeight}px` : 0)
    }
  }, [isActive])

  return (
    <ItemWrapper isActive={isActive}>
      <Question isActive={isActive}>
        {item.question}
        <span>
          <ArrowDownIcon />
        </span>
      </Question>
      <Answer id={`item-${idx}`} height={height} isActive={isActive}>
        {item.answer}
      </Answer>
    </ItemWrapper>
  )
}

export default AccordionItem
