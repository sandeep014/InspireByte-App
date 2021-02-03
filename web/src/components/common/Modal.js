import React from 'react'
import styled, { keyframes } from 'styled-components'
import { Icon } from '../'

const fadeIn = keyframes`
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
`

const Overlay = styled.div`
  position: fixed;
  left: 0;
  top: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  z-index: 5000;
`

const ModalWrapper = styled.div`
  position: fixed;
  left: calc(100vw/2 - 256px);
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  background: white;
  top: 52px;
  width: 512px;
  padding: 20px 40px;
  z-index: 5001;
  animation: ${fadeIn} 0.3s linear;
  max-height: calc(100vh - 104px);
  overflow-y: auto;
`

const CloseButton = styled.div`
  position: absolute;
  right: 10px;
  top: 10px;
  cursor: pointer;
`

class Modal extends React.Component {
  componentDidMount() {
    document.addEventListener('keydown', this.handleKeyPress)
  }

  componentWillUnmount() {
    document.removeEventListener('keydown', this.handleKeyPress)
  }

  handleKeyPress = (e) => {
    const { closeModal, modalOpen } = this.props
    if(e.keyCode !== 27 || !modalOpen) return

    closeModal()
  }

  render () {
    const { modalOpen, children, closeModal } = this.props

    if(!modalOpen) return null

    return (
      <React.Fragment>
        <Overlay
          modalOpen={modalOpen}
          onClick={closeModal}
        />

        <ModalWrapper modalOpen={modalOpen}>
          <CloseButton>
            <Icon
              type='close'
              dimensions={24}
              click={closeModal}
              marg='0 0 0 5px'
            />
          </CloseButton>

          {children}
        </ModalWrapper>
      </React.Fragment>
    )
  }
}

export default Modal
