import React from 'react'
import styled, { css } from 'styled-components'

import ArrowRightIcon from '../../assets/ArrowRightIcon'
import { theme } from '../../lib'

const StyledButton = styled.button`
  width: ${props => props.width ? props.width : '200px'};
  height: 50px;
  padding: 10px 40px;
  border: 2px solid ${theme.BLUE_1};
  cursor: pointer;
  border-radius: 4px;
  color: ${theme.BLUE_1};
  font-size: 18px;
  font-weight: 500;
  background-color: ${props => props.bgColor && props.bgColor};
  border-color: ${props => props.borderColor && props.borderColor};
  color: ${props => props.color && props.color};
  margin: ${props => props.marg && props.marg};
  display: flex;
  align-items: center;

  width: ${props => props.wid && props.wid};
  padding: ${props => props.pad && props.pad};

  &:focus {
    outline: none;
  }

  padding: ${props => props.showArrow && '0px'};
`

const TextSpan = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
`

const ArrowSpan = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 50px;
  height: 100%;
  border-left: 1px solid ${theme.BLUE_1};
`

const Button2 = props => (
  <StyledButton {...props}>
    <TextSpan>{props.text}</TextSpan>
    {props.showArrow && (
      <ArrowSpan>
        <ArrowRightIcon fill={props.arrowColor} width="14px" height="14px" />
      </ArrowSpan>
    )}
  </StyledButton>
)

Button2.defaultProps = {
  bgColor: 'white',
  borderColor: theme.BLUE_1,
  color: theme.BLUE_1,
  showArrow: false,
  arrowColor: 'white'
}

export default Button2
