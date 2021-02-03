import React from 'react'
import styled from 'styled-components'
import { withRouter } from 'react-router-dom'
import { connect } from 'react-redux'

const Text = styled.div`
color: white;
text-decoration: none;
text-transform: uppercase;
font-weight: 600;
font-size: 14px;
display: flex;
transition: background-color 0.3s;
align-items: center;
padding: 20px;
cursor: pointer;

&:hover {
  background: #3e89bd;
}
`

const Logout = ({ logout }) => (
  <Text onClick={() => logout()}>
    Logout
  </Text>
)

const mapDispatchToProps = (dispatch, ownProps) => {
  return {
    logout: (payload, navigation) => {
      dispatch({
        type: 'LOGOUT'
      })

      // go to not user
      ownProps.history.push('/')
    },
  }
}

export default withRouter(connect(null, mapDispatchToProps)(Logout))
