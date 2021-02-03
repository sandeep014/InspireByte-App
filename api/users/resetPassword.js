import { User } from '../../models'
import ObjectId from 'bson-objectid'

async function action(req, res) {
  const { email, password, token } = req.body

  const user = await User.findOne({
    email: email.toLowerCase().trim(),
    'resetToken.token': token
  })
  if(!user) return res.status(405).send('Password reset failed.')

  user.password = user.generateHash(password)
  user.resetToken = {}

  const saved = await user.save()
  if(!saved) return res.status(405).send('Password reset failed.')

  res.sendStatus(200)
}

export default {
  method: 'post',
  action
}
