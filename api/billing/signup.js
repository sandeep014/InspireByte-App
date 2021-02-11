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

const oneTime = 'price_1IGmtFLgs0u1pHcANkjouJXt',
  sub = 'price_1IGmtFLgs0u1pHcA6fqfnvM6'

async function action(req, res) {

  const {id} = req.user,
        { cardId, last4, token } = req.body
  const stripe = new Stripe(config.REMOVED_SK),
        user = await User.findById(id),
        { billing, email } = user
 // res.send({config.REMOVED_SK})
 // res.send({stripe})
/*  
  billing.cardId = cardId
  billing.last4 = last4
  
  const customer = await stripe.customers.create({
    email: user.email,
    source: token
  })
 // if(customer.status!=200) return handleRes({ err: 'Unable to get stripe customer.' })
  
  billing.customerId = customer.id

 const subscription = await stripe.subscriptions.create({
    customer: customer.id,
    items: [
      { price: oneTime },
    ]
  })
 
 billing.customerId = customer.id

 const charge = await stripe.charges.create({
    customer: customer.id,
    amount: 1000,
    currency: 'USD'
  })
  
   res.send({'subs': charge})
  //res.send({'customer': JSON.parse(customer).id})
  */
}

export default docs
