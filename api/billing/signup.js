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

const oneTime = 'price_1IJhxzLgs0u1pHcADVJ2dH1S',
  sub = 'price_1IFlytLgs0u1pHcA9J6udBGl'

async function action(req, res) {

  const {id} = req.user,
        { cardId, last4, token, sub_type } = req.body
  if(sub_type=='annual'){
          sub = 'price_1INi2DLgs0u1pHcAtkKYkz7w'
        }
  const stripe = new Stripe(config.REMOVED_SK),
        user = await User.findById(id),
        { billing, email } = user

  billing.cardId = cardId
  billing.last4 = last4
  
  const customer = await stripe.customers.create({
    email: user.email,
    source: token
  })
 // if(customer.status!=200) return handleRes({ err: 'Unable to get stripe customer.' })
  
  billing.customerId = customer.id

//  const subscription = await stripe.subscriptions.create({
//     customer: customer.id,
//     items: [
//       { price: sub },
//     ]
//   })
  
 const subDate = new Date(new Date().getTime()+(10*24*60*60*1000))
 const subDate1 = Math.round(subDate.getTime() / 1000)
 const subscriptionSchedule = await stripe.subscriptionSchedules.create({
    customer: customer.id,
    start_date: subDate1,
    end_behavior: 'release',
    phases: [
    {
      items: [
        {
          price: sub
        }
      ]
    }
  ],
  })

 
 billing.customerId = customer.id

 const charge = await stripe.charges.create({
    customer: customer.id,
    amount: 49700,
    currency: 'USD'
  })

  var message = "Thanks for showing your intrest our team will contact you soon";
    var to = email;
    console.log(sendEmail(to, message))
  
  await user.save()
  res.send({ billing: { last4 } })
}

export default docs
