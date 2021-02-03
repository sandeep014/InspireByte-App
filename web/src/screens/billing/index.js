import React, { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import styled from 'styled-components'
import { format } from 'date-fns'
import { theme, Api } from '../../lib'
import { Container, Text, Modal, Button, Icon, Spinner } from '../../components'

import ChangeCard from './ChangeCard'

import { Elements } from '@stripe/react-stripe-js'
import { loadStripe } from '@stripe/stripe-js'

const stripe = loadStripe(process.REMOVED.REACT_APP_REMOVED_PK)

const ButtonContainer = styled.div`
  display: flex;
  padding: 2px 5px;
  cursor: pointer;
  justify-content: flex-end;

  &:hover {
    background-color: #f1f1f1;
  };
`

function Billing() {
  const [modalOpen, setModalOpen] = useState(false)
  const [history, setHistory] = useState(null)
  const { billing: { last4 }, _id, isAffiliate } = useSelector(state => state.user)

  useEffect(() => {
    const fetchData = async () => {
      const res = await Api.get('/billing/history')
      if(!res) return

      setHistory(res.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)))
    }

    fetchData()
  }, [])

  const toggleModal = () => {
    setModalOpen(!modalOpen)
  }

  return (
    <Container>
      <Container borderBottom pad='0 0 20px 0' marg='20px 0 0' wid='800px'>
        <Container
          hasFlex
          contentJustify='space-between'
          itemsAlign='center'
        >
          <Text weight='600'>
            **** **** **** {last4}
          </Text>
            <ButtonContainer
              onClick={toggleModal}
            >
              <Icon type='payment' marg="0 0 0 0" color={theme.BLUE_1}/>
              <Button
                marg='0 0 0 10px'
                text='change card'
                textButton
              />
            </ButtonContainer>
        </Container>

        <Text marg='10px 0 0' size='13px' col={theme.GRAY_9}>
          This card is your primary method of payment. You can change your payment method at any time.
        </Text>

        <Text marg='10px 0 0'>
          You're all set!
        </Text>

        {isAffiliate && (
          <Container hasFlex marg='10px 0 0'>
            <Text size='14px' marg='0 5px 0 0'>Referral link: </Text>
            <Text size='14px' col={theme.GRAY_9}>
              {`https://simplifyrei.net/#${_id}`}
            </Text>
          </Container>
        )}
      </Container>
      {/*
      <Container>
        <Container
          ht='38px'
          pad='0 20px'
          hasFlex
          bg={theme.BLUE_1}
          contentJustify='space-between'
        >
          <Text wid='160px'size='15px' col='white'>Description</Text>
          <Text wid='160px' size='15px' ta='center' col='white'>Amount</Text>
          <Text wid='160px' size='15px' ta='right' col='white'>Date</Text>
        </Container>

        {history ? history.map((x, i) => (
          <Container
            borderBottom
            pad='10px 20px'
            contentJustify='space-between'
            hasFlex
          >
            <Text wid='160px' size='13px'>{x.description}</Text>
            <Text wid='160px' size='13px' ta='center'>{`$${x.amount.toFixed(2)}`}</Text>
            <Text wid='160px' size='13px' ta='right'>{format(new Date(x.createdAt), 'MM/dd/yyyy')}</Text>
          </Container>
        )) : (
          <Container ht='300px' bg='white' hasFlex>
            <Spinner />
          </Container>
        )}

        {history && !history.length && (
          <Container
            hasFlex
            ht='200px'
            itemsAlign='center'
            contentJustify='center'
          >
            <Text fontStyle='italic' col={theme.GRAY_2} weight='600'>
              You don't have any billing information yet.
            </Text>
          </Container>
        )}
      </Container>
      */}

      <Modal modalOpen={modalOpen} closeModal={toggleModal}>
        <Elements stripe={stripe}>
          <ChangeCard closeModal={toggleModal}/>
        </Elements>
      </Modal>
    </Container>
  )
}

export default Billing
