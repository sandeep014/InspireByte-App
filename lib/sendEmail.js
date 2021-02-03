import axios from 'axios'
import fs from 'fs'
import config from '../config'

const apikey = config.REMOVED
const sender = 'skiptrace@simplifyskips.net'
const senderName = 'SimplifySkips Support'

export default async (to, content) => {
  axios.defaults.headers.common = {'Authorization': `Bearer ${apikey}`}

  const URL = 'https://sendgrid.com/v3/mail/send'
  let params = {
    personalizations: [
      {
        to: [{email: to}],
        subject: 'Your password reset request - SimplifySkips'
      }
    ],
    from: {
      email: sender,
      name: senderName
    },
    content: [
      {
        type: 'text/html',
        value: content || "No content"
      }
    ]
  }

  try {
    const req = await axios.post(`${URL}`, params)
    console.log('Email sent.')

    return true
  } catch(err) {
    console.log(err.response.data)

    return null
  }
}
