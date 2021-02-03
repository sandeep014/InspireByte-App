import { User } from '../../models'

async function action(req, res) {
  const { token } = req.body

  if(!token) return res.sendStatus(401)

  const user = await User.findOne({ 'resetToken.token': token })

  // user not found with given token
  if(!user) return res.status(405).send()
  // get token created date and add 24h to get expiration time.
  const dueDate = user.resetToken.createdAt.getTime() + (24 * 60 * 60 * 1000)
  // create now
  let now = (new Date()).getTime()
  // check if token expired
  if (now > dueDate) return res.status(405).send()
  // return user
  res.send(user.email)
}

export default {
  method: 'post',
  action
}
