import { User } from '../../models'
import config from '../../config'
import jwt from 'jsonwebtoken'
import sendEmail from '../../lib/sendEmail.js'

const docs = {
  method: 'post',
  action
}

async function action(req, res) {
  const { email, password, affId } = req.body

  // check if there is a user with the same email
  const exists = await User.findOne({ email: email.toLowerCase() })
  if(exists) return res.status(406).send('Email already exists.')

  const newUser = new User({ email })

  if(affId) newUser.affId = affId.replace('#', '')

  // create and save hashed password
  newUser.password = newUser.generateHash(password)

  const user = await newUser.save(),
    tokenData = { id: user.id },
    // create a token
    token = jwt.sign(tokenData, config.JWT_SECRET, { expiresIn: '30d' })
    
  res.send({ user, token })
}

export default docs
