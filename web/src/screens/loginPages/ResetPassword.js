import React, { useState, useEffect } from 'react'
import { connect } from 'react-redux'
import { Api } from '../../lib'
import { Input, Button, Container, Text, Spinner, Modal, Icon } from '../../components'
import { useRouteMatch } from 'react-router-dom'

function ResetPassword({ history, handleRes, handleLoading, login }) {
  // the params passed
  const { token } = useRouteMatch().params

  const [password1, setPassword1] = useState('')
  const [password2, setPassword2] = useState('')
  const [email, setEmail] = useState('')
  const [modalOpen, setModalOpen] = useState(false)

  // formState has 3 states.
  //  1 = A user exist with not expired token. The form will be shown.
  //  0 = A user with given token is in search. Show loading screen.
  // -1 = No user with given token | the token is expired. Show token is expired screen.
  const [formState, setFormState] = useState(0)

  useEffect(() => {
    const fetchUser = async () => {

      // get user from db with token.
      const user = await Api.post('/users/checkResetToken', { token })

      if(!user) {
        // no user found for token or token is expired
        setFormState(-1)
      } else {
         // user is found. show form.
        setEmail(user)
        setFormState(1)
      }
    }

    fetchUser()
  }, [])

  const savePassword = async () => {
    if(password1 !== password2) return handleRes({ err: 'Passwords don\'t match.' })

    const res = Api.post(
      '/users/resetPassword',
      { email, password: password1, token: token }
    )
    if(!res) return
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
    history.push('/login')
  }

  if(modalOpen) return (
    <Container
      pad='20px'
      marg='0 auto'
      hasFlex
      flexDir='column'
      contentJustify='center'
      itemsAlign='center'
      ht='100vh'
      maxWid='400px'
      hasFade
    >
      <Text>You've changed your password successfully!</Text>

      <Container
        style={{ cursor: 'pointer' }}
        onClick={() => history.push('/login')}
      >
        <Text marg='10px 0 0' fontStyle='italic' size='12px' weight='bold'>
          Return to login page.
        </Text>
      </Container>
    </Container>
  )

  return (
    <Container
      marg='0 auto'
      hasFlex
      flexDir='column'
      contentJustify='center'
      itemsAlign='center'
      ht='calc(100vh - 260px)'
      maxWid='400px'
    >
      {formState === 1 &&
        <React.Fragment>
          <Text marg='0 0 15px' size='32px' weight='bold'>Password Reset</Text>

          <Text>Reset your password for: {email}</Text>

          <Input
            type='password'
            marg='10px 0 0'
            value={password1}
            placeholder='Password'
            onChange={({ target }) => setPassword1(target.value)}
          />

          <Input
            type='password'
            submit={savePassword}
            marg='10px 0 0'
            value={password2}
            placeholder='Verify Password'
            onChange={({ target }) => setPassword2(target.value)}
          />

          <Button
            action='reset'
            marg='15px 0 0'
            wid='100%'
            text='reset'
            onClick={savePassword}
          />

          <Container
            style={{ cursor: 'pointer' }}
            onClick={() => history.push('/login')}
          >
            <Text marg='10px 0 0' fontStyle='italic' size='12px' weight='bold'>
              I remember my password. Go back!
            </Text>
          </Container>
        </React.Fragment>
      }

      {formState === 0 && (
        <React.Fragment>
          <Spinner />
        </React.Fragment>
      )}

      {formState === -1 && (
        <React.Fragment>
          <Text>Token expired.</Text>

          <Container
            style={{ cursor: 'pointer' }}
            onClick={() => history.push('/login')}
          >
            <Text marg='10px 0 0' fontStyle='italic' size='12px' weight='bold'>
              Return to login page.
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
    }
  }
}

export default connect(null, mapDispatchToProps)(ResetPassword)
