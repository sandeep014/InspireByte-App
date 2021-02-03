import React from 'react'
import styled from 'styled-components'
import { useHistory } from 'react-router-dom'

import { theme } from '../../lib'
import {
    Text,
    Heading,
    Button2,
    StyledDiv,
    StyledSpan
  } from '../../components'
import PricingPicture from '../../assets/Pricing.png'
import TickIcon from '../../assets/TickIcon'
import Security from '../../assets/Security.png'

const PricingSection = styled.section`
background: url(${props => props.bgImg}) no-repeat;
background-size: cover;
padding: 70px 0;
`;

const PricingCard = styled.div`
    display: flex;
    flex-direction: column;
    padding: 25px 75px;
    background-color: white;
    border-radius: 4px;
    flex: 0 0 23%;
    padding: 20px;
`;

const DollarSpan = styled.span`
font-size: 18px;
color: ${props => props.col === 'gray' ? theme.GRAY_12 :  theme.BLACK_5};
opacity: 0.8;
margin-right: 3px;
`

const ListItem = styled(Text)`
  display: flex;
  align-items: center;
  min-width: 160px;
`

const MiddleLinedDiv = styled(StyledDiv)`
    position: relative;

    &:after {
        content: '';
        width: 45%;
        flex: 1 1;
        position: absolute;
        border-bottom: 1px solid ${theme.GRAY_12};
        top: 50%;
    }
`

const pricingData =  [
    {
        title: 'Under 1000 records',
        price: '0.14'
    },
    {
        title: '1,000 - 5,000 records',
        price: '0.13'
    },
    {
        title: '5,000 - 10,000 records',
        price: '0.12'
    },
    {
        title: '10,000+ records',
        price: '0.11'
    }
]

const Pricing = () => {
    const history = useHistory();

  return (
    <PricingSection bgImg={require('../../assets/Pricing.png')} id='pricing' bgImg={PricingPicture}>
      <StyledDiv maxWid='1440px' marg='0 auto' flexDirection='column' >
          <Heading
          ta='center'
          size='48px'
          col='white'
          level={2}
          marg='0 0 40px 0'
          textTransform='normal'
          >
              Pricing
          </Heading>

          <StyledDiv justifyContent='space-between'>
            {pricingData.map(item => <PricingCard>
              <StyledDiv justifyContent='center'>
                <img src={Security} width='100px' height='100px' />
              </StyledDiv>

              <Heading
              ta='center'
              level={4}
              size='18px'
              col={theme.BLACK_5}
              marg='20px 0 0 0'
              >
                {item.title}
              </Heading>

              <StyledDiv marg='0 0 30px 0' justifyContent='center' alignItems='center'>
                <DollarSpan>$</DollarSpan>

                <Text
                  pos='relative'
                  size='50px'
                  weight='700'
                  col={theme.BLACK_5}
                  ta='center'
                >
                  {item.price}
                </Text>

                <StyledSpan size='18px' col={theme.BLACK_5}>
                  /per match
                </StyledSpan>
              </StyledDiv>

              <StyledDiv flexDirection="column" alignItems="center">
                <ListItem size='16px' col={theme.BLACK_5} marg='0 0 10px 0'>
                  <TickIcon fill={theme.BLUE_1} />

                  <StyledSpan marg='0 0 0 15px'>
                    Encrypted Process
                  </StyledSpan>
                </ListItem>

                <ListItem size='16px' col={theme.BLACK_5} marg='0 0 10px 0'>
                  <TickIcon fill={theme.BLUE_1} />

                  <StyledSpan marg='0 0 0 15px'>
                    High Accuracy
                  </StyledSpan>
                </ListItem>

                <ListItem
                  size='16px'
                  col={theme.BLACK_5}
                  marg='0 0 10px 0'
                  alignItems='center'
                >
                  <TickIcon fill={theme.BLUE_1} />

                  <StyledSpan marg='0 0 0 15px'>
                    Simple to use
                  </StyledSpan>
                </ListItem>
              </StyledDiv>
                <StyledDiv marg='40px 0 0 0' justifyContent='center'>
                    <Button2 text='Start Here' onClick={() => history.push('/register')} showArrow arrowColor={theme.BLUE_1} />
                </StyledDiv>
            </PricingCard>
            )}

          </StyledDiv>
      </StyledDiv>
    </PricingSection>
  )
}


export default Pricing
