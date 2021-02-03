import { sendEmail } from '../../lib'
import { User } from '../../models'
import ObjectId from 'bson-objectid'

async function action(req, res) {
 const { email } = req.body

  // get user for email
  const user = await User.findOne({ email: email.toLowerCase().trim() })
  if(!user) return res.status(405).send('User not found.')

  const resetToken = ObjectId()

  const content = `
  <p>Please click the link below to reset your password. This link expires in 15 minutes.</p>

  <p style='font-size: 16px; font-weight: 600'><a href="https://www.simplifyrei.net/resetPassword/${resetToken}">The password reset link</a></p>
  `

  await user.updateOne({
    resetToken: {
      createdAt: new Date(),
      token: resetToken
    }
  })

  // send email
  sendEmail(req.body.email, content)

  res.sendStatus(200)
}

export default {
  method: 'post',
  action
}
