import React, { useState } from 'react'
import { connect } from 'react-redux'
import { Api } from '../../lib'
import { Input, Button, Container, Text } from '../../components'

function Login({ history, handleRes, handleLoading, login }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const signin = async() => {
    const mailReg = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    if(!mailReg.test(email)) return handleRes({ err: 'Not a valid e-mail!' })

    handleLoading('login')

    const res = await Api.post('/users/login', { email, password })
    console.log(res);

    
    handleLoading(null)
    if(!res) return

    localStorage.setItem('token', res.token)
    login(res.user)
    history.push('/')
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
      <Input
        type='email'
        value={email}
        placeholder='E-mail'
        onChange={({ target }) => setEmail(target.value)}
      />

      <Input
        type='password'
        submit={signin}
        marg='10px 0 0'
        value={password}
        placeholder='Password'
        onChange={({ target }) => setPassword(target.value)}
      />

      <Button
        action='login'
        marg='15px 0 0'
        wid='100%'
        text='login'
        onClick={signin}
      />

      <Container
        style={{ cursor: 'pointer' }}
        onClick={() => history.push('/forgotPassword')}
      >
        <Text marg='20px 0 0' weight='bold'>
          I forgot my password!
        </Text>
      </Container>

      <Container
        style={{ cursor: 'pointer' }}
        onClick={() => history.push('/register')}
      >
        <Text marg='10px 0 0' weight='bold'>
          Don't have an account? Register
        </Text>
      </Container>
    </Container>
  )
}

const mapStateToProps = state => {
  return {}
}

const mapDispatchToProps = dispatch => {
  return {
    login: (payload) => {
      dispatch({
        type: 'SET_USER',
        payload: {
          ...payload,
          fromLogin: true
        }
      })
    },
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

export default connect(mapStateToProps, mapDispatchToProps)(Login)
