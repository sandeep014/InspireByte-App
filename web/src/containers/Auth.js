import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'
import styled from 'styled-components'
// navigators
import NotUser from './NotUser'
import User from './User'
import { Navbar, Footer } from '../components'

import { Container, Text } from '../components'

const ContentWrap = styled.div`
  padding: ${props => props.isMobile && !props.isHome ? '100px 15px' : '100px 0 0'};
  min-height: calc(100vh - 160px);
`

const Navigator = () => {
  const user = useSelector(state => state.user),
    isMobile = window.innerWidth < 768,
    location = useLocation()

  useEffect(() => {
    if(!location.hash.length) return

    localStorage.setItem('affId', location.hash)
  }, [])

  return (
    <React.Fragment>
      <Navbar />
      <ContentWrap isMobile={isMobile} isHome={location.pathname === '/'}>
        {user && user._id ? <User /> : <NotUser/>}
      </ContentWrap>

      <Footer />
    </React.Fragment>
  )
}

const mapStateToProps = state => {
  return {
    user: state.user
  }
}

export default Navigator
