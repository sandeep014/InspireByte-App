import React, { useState } from 'react'
import { connect } from 'react-redux'
import { Api } from '../../lib'
import { Input, Button, Container, Text } from '../../components'

function SignUp({ history, handleRes, login, handleLoading }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [password2, setPassword2] = useState('')

  const signUp = async () => {
    const mailReg = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/

    if(!mailReg.test(email)) return handleRes({ err: 'Not a valid e-mail!' })

    if(!password.length || !password2.length) return handleRes({ err: 'Please confirm your password!' })
    if(password !== password2) return handleRes({ err: 'Passwords must be the same!' })
    handleLoading('signup')

    const affId = localStorage.getItem('affId')
    const res = await Api.post('/users/signup', { email, password, affId })
    handleLoading(null)
    if(!res) return handleRes({ err: 'Unable to get server response.' })
    
    //alert(JSON.stringify(res));

    localStorage.setItem('token', res.token)
   // alert(localStorage.getItem('token'));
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
        marg='10px 0 0'
        value={email}
        placeholder='E-mail address'
        onChange={({ target }) => setEmail(target.value)}
      />

      <Input
        type='password'
        marg='10px 0 0'
        placeholder='Password'
        value={password}
        onChange={({ target }) => setPassword(target.value)}
      />

      <Input
        type='password'
        submit={signUp}
        marg='10px 0 0'
        placeholder='Confirm password'
        value={password2}
        onChange={({ target }) => setPassword2(target.value)}
      />

      <Button
        action='signup'
        marg='15px 0 0'
        wid='100%'
        text='Register'
        onClick={signUp}
      />

      <Container
        style={{ cursor: 'pointer', width: '100%'}}
        onClick={() => history.push('/login')}
      >
        <Text ta='center' marg='20px 0 0' weight='bold'>
          Already have an account? Login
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
    handleRes: (payload) => {
      dispatch({
        type: 'HANDLE_RES',
        payload
      })
    },
    handleLoading: (payload) => {
      dispatch({
        type: 'LOADING_BUTTON',
        payload
      })
    },
    login: (payload) => {
      dispatch({
        type: 'SET_USER',
        payload
      })
    },
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(SignUp)
