import { User } from '../../models'
import config from '../../config'
import jwt from 'jsonwebtoken'

const docs = {
  method: 'post',
  action
}

async function action(req, res) {
  const { email, password } = req.body

  // check if the user exists
  const user = await User.findOne({ email: email.toLowerCase() })
  if(!user) return res.status(405).send('User not found')

  // check if the password is correct
  const valid = user.validPassword(password)
  if(!valid) return res.status(405).send('Incorrect password')

  const tokenData = { id: user.id },
    // create a token
    token = jwt.sign(tokenData, config.JWT_SECRET, { expiresIn: '14d' })

  res.send({ user, token })
}

export default docs


/*
  Login Code Variation

  const { phone, code } = req.body

  console.log('logging in')
  // check if the user exists
  const user = await User.findOne({ phone: formatPhone(phone) })
  if(!user) return res.status(400).send('User not found')

  const { loginCode, codeValidUntil, loginTries } = user

  // check if the code is still valid
  if(new Date() > new Date(codeValidUntil)) return res.status(400).send('Code expired')

  // check if the code user entered is correct
  if(loginCode !== code) {
    // check how many times the user tried
    if(loginTries === 2) return res.status(405).send('You have tried too many times')

    user.loginTries = loginTries + 1
    await user.save()

    return res.status(400).send('Code is incorrect')
  }

  const tokenData = { id: user.id },
    // create a token
    token = jwt.sign(tokenData, config.JWT_SECRET, { expiresIn: '14d' })

  // send the token and user object as response
  res.send({ user, token })
*/
