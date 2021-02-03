import { User } from '../../models'

const docs = {
  method: 'get',
  action,
  description: ''
}

async function action(req, res) {
  const { id } = req.user

  const user = await User.findById(id)
  if(!user) return res.end()

  res.send(user.billingHistory)
}

export default docs
