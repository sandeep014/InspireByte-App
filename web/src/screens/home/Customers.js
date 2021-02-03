import React, { useState, useEffect } from 'react'
import styled from 'styled-components'

import { theme } from '../../lib'
import {
  Section,
  Text,
  Heading,
  StyledSpan
} from '../../components'
import ArrowLeftIcon from '../../assets/ArrowLeftIcon'
import ArrowRightIcon from '../../assets/ArrowRightIcon'

const CustomerCard = styled.div`
  padding: 40px 30px;
  background-color: ${theme.WHITE};
  width: 360px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: absolute;
  left: ${props => props.leftPos};
  transition: left 0.5s;
`

const Image = styled.img`
  height: 100%
  object-fit: cover;
  border-radius: ${props => props.rounded && '100%'};
`

const SliderWrapper = styled.div`
  max-width: 1140px;
  position: relative;
  overflow: hidden;
  height: 300px;
  width: 100%;
  margin: 0 auto;
`

const customers = [
  { name: 'John Doe', company: 'Google', text: 'asdasdasdasdasd' },
  { name: 'Jack Spirit', company: 'Facebook', text: 'asdasdasdasdasd' },
  { name: 'Jane Janey', company: 'RealSkips', text: 'asdasdasdasdasd' },
  { name: 'Mel Gibson', company: 'HelloWorld', text: 'asdasdasdasdasd' },
  { name: 'Tolun Luna', company: 'CoProductivity', text: 'asdasdasdasdasd' },
]

let timer

function Customers() {
  const [current, setCurrent] = useState(1)

  useEffect(() => {
    startTimer()

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {

  }, [current])

  function next() {
    clearInterval(timer)
    setCurrent(current => current === customers.length-2 ? 1 : current+1)

    startTimer()
  }

  function previous() {
    clearInterval(timer)
    setCurrent(current => current === 1 ? customers.length-2 : current-1)

    startTimer()
  }

  function startTimer() {
    timer = setInterval(() => {
      next()
    }, 3000)
  }

  return (
    <Section bgColor={theme.GRAY_10} alignItems="center">
      <Heading
        level={3}
        size='48px'
        col={theme.BLACK_5}
        marg='0 0 40px 0'
        ta='center'
        wid='100%'
      >
        Our Customers
      </Heading>

      <ArrowLeftIcon onClick={previous} />

      <SliderWrapper>
        {customers.map((customer, i) => {
          const leftPos = current === 1 ? i*(360+30) : (i-(current-1))*(360+30)

          return (
            <CustomerCard key={i} leftPos={`${leftPos}px`}>
              <Heading
                level={4}
                col={theme.GRAY_9}
                size='35px'
                weight='600'
                marg='0 0 34px 0'
                ta='center'
              >
                {customer.company}
              </Heading>

              <Text
                size='18px'
                lineHeight='28px'
                col={theme.GRAY_9}
                ta='center'
                marg='0 0 30px 0'
              >
                {customer.text}
              </Text>

              <Image rounded width='60px' height='60px' />

              <StyledSpan
                size='14px'
                col={theme.BLACK_6}
                marg='0 0 5px 0'
              >
                {customer.name}
              </StyledSpan>
            </CustomerCard>
          )
        })}
      </SliderWrapper>

      <ArrowRightIcon onClick={next} fill={theme.GRAY_9} />
    </Section>
  )
}

export default Customers
