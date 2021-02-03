import React from 'react'
import styled from 'styled-components'
import { theme } from '../../lib'

const SwitchWrap = styled.div`
  width: 46px;
  height: 28px;
  border-radius: 24px;
  position: relative;
  background: ${props => props.on ? theme.GREEN_50 : theme.GRAY_25};
  transition: background 0.2s;
  cursor: pointer;
`

const Button = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  position: absolute;
  left: ${props => props.on ? '20px' : '2px'};
  background: white;
  transition: left 0.2s;
  top: 2px;
`

const Switch = ({ on, onClick }) => (
  <SwitchWrap on={on} onClick={onClick}>
    <Button on={on} />
  </SwitchWrap>
)

export default Switch
