import React, { useState, useEffect } from 'react'
import { Input, Button, Container, Text } from '../../components'
import { connect } from 'react-redux'
import { Api, theme } from '../../lib'

function ForgotPassword({ history, handleRes, handleLoading, login }) {
  const [email, setEmail] = useState('')
  const [emailSent, setEmailSent] = useState(false)

  const sendMail = async () => {
    handleLoading('sendMail')
    const mailReg = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    if(!mailReg.test(email)) return handleRes({ err: 'Not a valid e-mail!' })

    const res = await Api.post('/users/forgotPassword', { email })
    handleLoading(null)

    setEmailSent(true)
  }

  return (
    <Container
      marg='0 auto'
      hasFlex
      flexDir='column'
      contentJustify='center'
      itemsAlign='center'
      ht='calc(100vh - 260px)'
      maxWid='400px'
      hasFade
    >
      {emailSent ? (
        <React.Fragment>
          <Text>Reset password e-mail has been sent. Please check your inbox.</Text>

          <Container
            style={{ cursor: 'pointer', width: '100%'}}
            onClick={() => history.push('/login')}
          >
            <Text ta='center' marg='10px 0 0' fontStyle='italic' size='12px' weight='bold'>
              Return to login page
            </Text>
          </Container>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Text size='13px' col={theme.GRAY_2} marg='0 0 10px'>
            Please enter your e-mail address and we'll send you a password reset link.
          </Text>

          <Input
            type='email'
            value={email}
            placeholder='E-mail address...'
            onChange={({ target }) => setEmail(target.value)}
            submit={sendMail}
          />

          <Button
            action='sendMail'
            marg='15px 0 0'
            wid='100%'
            text='Send me a reset link'
            onClick={sendMail}
          />

          <Container
            style={{ cursor: 'pointer' }}
            onClick={() => history.push('/login')}
          >
            <Text marg='20px 0 0' weight='bold'>
              I remember my password. Go back
            </Text>
          </Container>
        </React.Fragment>
      )}
    </Container>
  )
}

const mapDispatchToProps = dispatch => {
  return {
    handleLoading: (payload) => {
      dispatch({
        type: 'LOADING_BUTTON',
        payload
      })
    },
    handleRes: (payload) => {
      dispatch({
        type: 'HANDLE_RES',
        payload
      })
    },
  }
}

export default connect(null, mapDispatchToProps)(ForgotPassword)
