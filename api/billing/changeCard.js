import { User } from '../../models'
import Stripe from 'stripe'
import config from '../../config'

const docs = {
  method: 'post',
  action,
  description: ''
}

async function action(req, res) {
  const { token, last4, cardId } = req.body

  const stripe = new Stripe(config.REMOVED_SK),
    user = await User.findById(req.user.id),
    { billing } = user


  const result = await stripe.customers.update(
    billing.customerId,
    { source: token }
  )
    .then(res => true)
    .catch(err => false)

  if(!result) return res.status(410).send('There was an error changing your card. Please try again.')

  billing.last4 = last4
  billing.cardId = cardId

  await user.save()

  res.status(202).send('You have successfully changed your card')
}

export default docs
