// the user was logged in before. send the initial data and a new JWT token

import { User } from '../../models'
import config from '../../config'
import jwt from 'jsonwebtoken'

async function action(req, res) {
  const user = await User.findById(req.user.id)

  const tokenData = { id: user.id },
    // create another token so that it doesn't expire
    token = jwt.sign(tokenData, config.JWT_SECRET, { expiresIn: '30d' })

  // send the token and user object as response
  res.send({ user, token })
}

export default {
  method: 'post',
  action
}
