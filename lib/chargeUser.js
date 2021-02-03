import { User } from '../models'
import config from '../config'
import Stripe from 'stripe'

export default async (amount, customerId) => {
  const stripe = new Stripe(config.REMOVED_SK)

  amount = Number(amount.toFixed())
  console.log('Amount:', amount)

  const charge = await stripe.charges
    .create({
      amount,
      currency: 'usd',
      customer: customerId
    })
    .then(async res => {
      let payout = (amount/100)*15

      // check if the user is a part of affiliate
      const user = await User
        .findOne({ 'billing.customerId': customer })
        .select('name affId')

      if(!user.affId) return true

      // the user was brought by an affiliate! lets pay them
      const affiliate = await User.findById(affId)

      await stripe.transfers.create({
        amount: payout,
        currency: 'usd',
        destination: affiliate.stripeAccId,
        description: 'Affiliate earnings',
        source_transaction: res.id
      })

      return true
    })
    .catch(err => {
      return { err: err.raw.message }
    })

  return charge
}
