import { User } from '../../models'
import config from '../../config'
import Stripe from 'stripe'

const docs = {
  method: 'get',
  action
}

async function action(req, res) {
  alert("setAffiliate");
  const stripe = new Stripe(config.REMOVED_SK)
  const user = await User.findById(req.user.id)

  let accId = user.stripeAccId
  if(!accId) {
    const acc = await stripe.accounts.create({
      type: 'express',
      email: user.email,
      country: 'US',
    })

    accId = acc.id

    await user.updateOne({
      stripeAccId: accId,
      isAffiliate: true
    })
  }

  const accountLinks = await stripe.accountLinks.create({
    account: accId,
    refresh_url: 'https://simplifyrei.net/become-affiliate',
    return_url: 'https://simplifyrei.net',
    type: 'account_onboarding',
  })

  res.send({ url: accountLinks.url })
}

export default docs
