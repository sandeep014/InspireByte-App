import Stripe from 'stripe'
import config from '../../config'
import { User } from '../../models'

const docs = {
  action,
  method: 'post',
  description: 'Webhook to listen stripe events'
}

async function action(req, res) {
  alert("stripe.js");
  res.sendStatus(200)
  const { event } = req.body
  if(!event || event.type !== 'charge.succeeded') return

  const { type, data: { object } } = event
  const { customer, amount, description, id } = object
  let payout = (amount/100)*15

  const sk = config.REMOVED_SK,
    stripe = new Stripe(sk)

  await stripe.transfers.create({
    amount: payout,
    currency: 'usd',
    destination: 'acct_1ICDkkQa8a0SiF4X',
    description: 'Affiliate earnings',
    source_transaction: id
  })

  // check if the user is a part of affiliate
  const user = await User
    .findOne({ 'billing.customerId': customer })
    .select('name affId')

  if(!user.affId) return

  // the user was brought by an affiliate! lets pay them
  const affiliate = await User.findById(affId)

  await stripe.transfers.create({
    amount: payout,
    currency: 'usd',
    destination: affiliate.stripeAccId,
    description: 'Affiliate earnings',
    source_transaction: id
  })
}

export default docs
