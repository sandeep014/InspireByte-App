import React from 'react'
import { connect } from 'react-redux'
import { Text, Container } from '../'
import { theme } from '../../lib'
import styled from 'styled-components'

const ErrWrap = styled.div`
  position: fixed;
  width: 560px;
  top: 75px;
  right: ${props => props.visible ? '20px' : '-560px'};
  transition: right 0.3s;
  background: ${props => props.isErr ? theme.BLUE_90 : theme.BLUE_15};
  padding: 25px;
  z-index: 10000;
  border-radius: 4px;
`

let timer
class ErrRes extends React.Component {
  state = {
    visible: false
  }

  componentDidMount() {
    this.show()
  }

  componentWillReceiveProps(nextProps) {
    const { errRes: { err = null, res = null} } = nextProps
    if(!nextProps) return

    if(this.props.errRes !== nextProps.errRes && (err || res)) {
      this.show()
    }
  }

  show() {
    clearTimeout(timer)

    this.setState({ visible: true })

    timer = setTimeout(() => {
      this.hide()
    }, 5000)
  }

  hide = () => {
    const { handleRes } = this.props

    clearTimeout(timer)

    this.setState({ visible: false })

    timer = setTimeout(() => {
      handleRes({})
    }, 1000)
  }

  render() {
    const { visible } = this.state
    const { errRes } = this.props

    if(!errRes) return null

    return (
      <React.Fragment>
        <ErrWrap visible={visible && errRes.err} isErr>
          <Container hasFlex flexDir='row' contentJustify='space-between'>
            <Container
              hasFlex
              bg='transparent'
              flexDir='row'
            >
              <Text marg='0 0 0 15px' col='white'>{errRes.err}</Text>
            </Container>

            <Container pointer onClick={this.hide} selfAlign='flex-start'>
              <Text col='white'>x</Text>
            </Container>
          </Container>
        </ErrWrap>

        <ErrWrap visible={visible && errRes.res}>
          <Container hasFlex flexDir='row' contentJustify='space-between'>
            <Container
              hasFlex
              bg='transparent'
              flexDir='row'
            >
              <Text marg='0 0 0 15px' col='white'>{errRes.res}</Text>
            </Container>

            <Container onClick={this.hide} selfAlign='flex-start'>
              <Text col='white'>x</Text>
            </Container>
          </Container>
        </ErrWrap>
      </React.Fragment>
    )
  }
}

const mapStateToProps = (state) => {
  return {
    errRes: state?.appState?.errRes || {}
  }
}

const mapDispatchToProps = dispatch => {
  return {
    handleRes: (payload) => {
      dispatch({
        type: 'HANDLE_RES',
        payload
      })
    },
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(ErrRes)
