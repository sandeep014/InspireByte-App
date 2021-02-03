import React from 'react'
import { Container } from '../'

const Spinner = () => (
  <Container
    hasFlex
    contentJustify='center'
  >
    <div className='lds-ellipsis'><div></div><div></div><div></div><div></div></div>
  </Container>
)

export default Spinner
