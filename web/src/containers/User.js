import React, { Component, useEffect } from 'react'
import { connect } from 'react-redux'
import { Route, Switch, withRouter } from 'react-router-dom'
import { Navbar, ContentArea, Container } from '../components'
import { getToken, Api } from '../lib'

import SignUp from './SignUp'
import Billing from '../screens/billing'

function BecomeAffiliate() {
  useEffect(() => {
    async function setAffiliate() {
      const res = await Api.get('/users/setAffiliate')
      window.location = res.url
    }

    setAffiliate()
  }, [])

  return null
}

class MainNavigation extends Component {
  state = {
    open: true
  }
  async componentDidMount() {
    const { userFromState, handleLoading, setUser } = this.props

    handleLoading(null)

    if(userFromState.fromLogin){
      setUser({
        ...userFromState,
        fromLogin: false
      })
      return
    }

    const existingToken = await getToken()

    // get user token
    const res = await Api.post('/users/loginWithToken', { token: existingToken })
    if(!res) return

    const { user, token } = res

    localStorage.setItem('token', token)

    setUser({ ...user, fromLogin: false })
  }

  setOpen = () => this.setState({ open: !this.state.open })

  render() {
    const { last4 } = this.props

    return (
      <Container>
        <Navbar />
        <Container>
          <ContentArea>
            <Switch>
              <Route exact path='/' component={last4 ? Billing : SignUp} />
              <Route exact path='/become-affiliate' component={BecomeAffiliate} />
            </Switch>
          </ContentArea>

          {/*<HowToUse open={this.state.open} setOpen={this.setOpen}/> */}
        </Container>

      </Container>
    )
  }
}

const mapStateToProps = state => {
  const { user } = state

  return {
    userFromState: user,
    last4: user?.billing.last4
  }
}

const mapDispatchToProps = dispatch => {
  return {
    setUser: (payload) => {
      dispatch({
        type: 'SET_USER',
        payload
      })
    },
    handleLoading: (payload) => {
      dispatch({
        type: 'LOADING_BUTTON',
        payload
      })
    },
  }
}

export default withRouter(
  connect(mapStateToProps, mapDispatchToProps)(MainNavigation)
)
