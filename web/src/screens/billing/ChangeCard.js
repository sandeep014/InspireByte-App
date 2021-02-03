import React from 'react'
import { connect } from 'react-redux'
import { Button, Container, Text } from '../../components'
import { Api, theme } from '../../lib'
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

const ChangeCard = ({ handleRes, closeModal, handleLoading, updateUser }) => {
  const stripe = useStripe(),
    elements = useElements()

  const handleSubmit = async () => {
    const cardElement = elements.getElement(CardElement)

    handleLoading('changeCard')

    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card: cardElement,
    })

    if(error) {
      handleLoading(null)
      return handleRes({ err: error.message })
    }

    const { token } = await stripe.createToken(cardElement)

    const res = await Api.post(
      '/billing/changeCard',
      {
        cardId: paymentMethod.id,
        last4: paymentMethod.card.last4,
        token: token.id
      }
    )

    handleLoading(null)
    if(!res) return

    closeModal()
    updateUser({ billing: { last4: paymentMethod.card.last4 } })
  }

  return (
    <Container pad='0px 40px'>
      <Text size='20px'>Change card</Text>
      <Text marg='5px 0 10px' size='13px' col={theme.GRAY_2}>
        This card will be used for future charges. You can change this card at anytime.
      </Text>

      <Container
        hasRadius='4px'
        fullBorder
        pad='10px'
        marg='0 auto'
      >
        <CardElement options={options} />
      </Container>

      <Container hasFlex>
        <Button
          hasFlex
          marg='20px 20px 0 0'
          text='CANCEL'
          bg={theme.GRAY_2}
          onClick={closeModal}
        />

        <Button
          action='changeCard'
          hasFlex
          marg='20px 0 0'
          text='SAVE'
          onClick={handleSubmit}
        />
      </Container>
    </Container>
  )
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
  }
}

export default connect(null, mapDispatchToProps)(ChangeCard)
