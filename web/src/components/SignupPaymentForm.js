import React, { useState } from 'react'
import { connect } from 'react-redux'
import { Button, Container, Text, Input } from './'
import { Api, theme } from '../lib'
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js'

const options = {
  style: {
    base: {
      iconColor: theme.BLUE_15,
      fontWeight: 500,
      fontSize: '16px',
      fontSmoothing: 'antialiased',
      ':-webkit-autofill': {
        color: '#aaa',
      },
      '::placeholder': {
        color: '#aaa',
      },
    },
    invalid: {
      iconColor: 'red',
      color: 'red',
    },
  },
}

const SignupPaymentForm = ({
  idx, handleRes, handleLoading, updateUser, handleHelp, user, method
}) => {
  const [code, setCode] = useState('')

  const stripe = useStripe(),
    elements = useElements()

  const handleSubmit = async (event) => {
    const cardElement = elements.getElement(CardElement)

    handleLoading('signUpPayment')

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
    })

    if(error) {
      handleLoading(null)
      return handleRes({ err: error.message })
    }

    const { token } = await stripe.createToken(cardElement)

    const data = {
      cardId: paymentMethod.id,
      last4: paymentMethod.card.last4,
      token: token.id,
      sub_type: method,
    }
    
   

    const res = await Api.post('/billing/signup', data)
  
    if(!res) return handleRes({ err: 'Unable to get stripe response.' });

    window.$FROM.trackSignup(
      {
        email: user?.email || '',
      }, 
      function(){
        console.log('callback received');
      }
    )

    handleHelp()
    updateUser(res)
    handleLoading(null)

  }

  return (
    <Container>
      <Container
        hasRadius='4px'
        fullBorder
        pad='10px'
        marg='0 auto'
      >
        <CardElement options={options}/>
      </Container>

      <Container hasFlex flexDir='column'>
        <Button
          wid='100%'
          marg='20px auto'
          text='Continue'
          action='signUpPayment'
          onClick={handleSubmit}
        />
      </Container>
    </Container>
  )
}
const mapStateToProps = state => {
  const { user } = state
  return {
    user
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
    handleLoading: (payload) => {
      dispatch({
        type: 'LOADING_BUTTON',
        payload
      })
    },
    updateUser: (payload) => {
      dispatch({
        type: 'UPDATE_USER',
        payload
      })
    },
    handleHelp: (payload) => {
      dispatch({
        type: 'HANDLE_HELP',
        payload: true
      })
    },
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(SignupPaymentForm)
