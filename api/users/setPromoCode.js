import { User } from '../../models'

const codes = ['closerclub', 'ronaproof']

const docs = {
  method: 'post',
  action
}

async function action(req, res) {
  const { code } = req.body

  const foundCode = codes.find(x => x === (code.toLowerCase()).trim())
  if(!foundCode) return res.status(410).send('This code is not eligible.')

  await User.findByIdAndUpdate(req.user.id, {
    promoCode: code
  })

  res.sendStatus(200)
}

export default docs
