import React from 'react'
import { Link } from 'react-router-dom'

import styled, { css } from 'styled-components'
import Facebook from '../../assets/Facebook'
import Instagram from '../../assets/Instagram'
import Twitter from '../../assets/Twitter'
import FooterLogo from '../../assets/FooterLogo.png'
import LongArrowUpIcon from '../../assets/LongArrowUpIcon'
import { theme } from '../../lib'

const StyledFooter = styled.div`
  background-color: ${theme.BLACK_5};
  display: flex;
  padding: ${props => props.isMobile ? '15px' : '40px 0 60px 0'};
`

const FooterCol = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;

  span {
    margin-top: 10px;
    font-size: 12px;
    color: ${theme.GRAY_9};
  }
`

const Container = styled.div`
  max-width: 1440px;
  padding: ${props => props.isMobile ? '15px' : '0 100px'};
  margin: 0 auto;
  display: flex;
  flex: 1;
  position: ${props => props.pos && props.pos};
  flex-direction: ${props => props.flexDir};

  ${window.innerWidth < 769 && css`
    align-items: center;

    ${FooterCol}, a {
      align-items: center;
      text-align: center;
    }
  `}  
`

const SecondCol = styled.div`
  margin: ${props => props.isMobile ? '0' : '0 10px 0 20vw'};
  padding-top: 7px;
  flex-direction: column;
  display: flex;

  a {
    margin-bottom: 10px;
    font-size: 14px;
    color: ${theme.GRAY_9};
  }
`

const ThirdCol = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex: 1;
  align-items: ${props => props.isMobile ? 'flex-start' : 'flex-end'};
`

const FooterList = styled.ul`
  display: flex;
  margin: 0 0 25px 0;

  li {
    margin: ${props => props.isMobile ? '10px 25px 0 0' : '10px 25px 0 0'};
  }
`

const StyledImage = styled.img`
  width: 145px;
`

const StyledArrowUpIcon = styled(LongArrowUpIcon)`
  position: absolute;
  right: 0px;
  cursor: pointer;

  ${window.innerWidth < 769 && css`
    right: 20px;
  `}`

const Footer = () => {
  const isMobile = window.innerWidth < 768

  function scrollTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  return (
    <StyledFooter>
      <Container
        pos='relative'
        flexDir={isMobile ? 'column' : 'row'}
        isMobile={isMobile}
      >
        <FooterCol isMobile={isMobile}>
          <StyledImage src={require('../../assets/logo.png')} />
          <span>© 2020 SimplifyREI All rights reserved</span>
        </FooterCol>

        <SecondCol isMobile={isMobile}>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/agreement">User Agreement</Link>
          <a href="https://app.linkmink.com/a/simplifyrei/727">Become Affiliate</a>
        </SecondCol>

        <ThirdCol isMobile={isMobile}>
          <FooterList isMobile={isMobile}>
            <li>
              <a href="https://www.facebook.com/SimplifyRei" target="_blank">
                <Facebook />
              </a>
            </li>
          </FooterList>
        </ThirdCol>

        <StyledArrowUpIcon
          onClick={scrollTop}
          width='28px'
          height='35px'
        />
      </Container>

    </StyledFooter>
  )
}

export default Footer
