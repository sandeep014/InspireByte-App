import { User } from '../../models'
import Stripe from 'stripe'
import config from '../../config'
import { chargeUser } from '../../lib'

const docs = {
  method: 'post',
  action,
  description: ''
}

//price_1IFlytLgs0u1pHcAslqAgOu0
//price_1IFlytLgs0u1pHcA9J6udBGl

const oneTime = 'price_1IFlytLgs0u1pHcAslqAgOu0',
  sub = 'price_1IFlytLgs0u1pHcA9J6udBGl'

async function action(req, res) {
  console.log("req:"+req);
  console.log("token: "+token);
  console.log("email: "+user.email);
  const { id } = req.user,
    { cardId, last4, token } = req.body

  const stripe = new Stripe(config.REMOVED_SK),
    user = await User.findById(id),
    { billing, email } = user

  billing.cardId = cardId
  billing.last4 = last4
  

  const customer = await stripe.customers.create({
    email: user.email,
    source: token
  })

  billing.customerId = customer.id

  await stripe.subscriptions.create({
    customer: customer.id,
    items: [
      { price: sub },
    ]
  })

  await stripe.charges.create({
    customer: customer.id,
    amount: 49700,
    currency: 'USD'
  })

  await user.save()

  res.send({ billing: { last4 } })
}

export default docs
