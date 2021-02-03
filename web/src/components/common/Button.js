import React from 'react'
import { connect } from 'react-redux'
import styled, { css } from 'styled-components'
import { Text, Spinner2 } from '../'
import { theme } from '../../lib'

const StyledButton = styled.button`
  padding: ${props => (props.pad ? props.pad : '0 15px')};
  cursor: pointer;
  border-radius: 5px;
  align-items: center;
  text-align: center;
  margin: ${props => props.marg && props.marg};
  width: ${props => props.wid && props.wid};
  border: 0 none;
  opacity: 0.8;
  transition: all 0.3s;
  min-height: 48.5px;
  align-self: ${props => (props.center ? 'center' : props.end && 'flex-end')};

  background-color: ${props => (props.bg ? props.bg : theme.BLUE_1)};

  ${props =>
    props.disabled &&
    css`
      background-color: ${theme.GRAY_2};
    `};

  ${props =>
    !props.disabled &&
    css`
      &:hover {
        opacity: 1;
      }
    `};

  ${props =>
    props.hasFlex &&
    css`
      flex: 1;
    `};

  ${props =>
    props.textButton &&
    css`
      padding: 0;
      background-color: transparent;
      min-height: auto;
      opacity: 1;
    `};
`

const Button = props => (
  <StyledButton {...props}>
    {props.loading ? (
      <Spinner2 />
    ) : (
      <Text
        ta="center"
        col={props.textButton ? theme.BLUE_1 : 'white'}
        size={props.size ? props.size : '15px'}
        weight={props.weight || '600'}
      >
        {props.text.toUpperCase()}
      </Text>
    )}
  </StyledButton>
)

const mapStateToProps = (state, ownProps) => {
  const {
    appState: { loadingButton },
  } = state

  return {
    loading: loadingButton && ownProps.action === loadingButton,
  }
}

export default connect(mapStateToProps)(Button)
