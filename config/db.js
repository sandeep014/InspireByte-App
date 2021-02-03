import mongo from 'mongoose'
import config from './'
import axios from 'axios'
import { differenceInSeconds } from 'date-fns'

export default async app => {
  mongo.Promise = global.Promise
  mongo.connect(config.DB_URL, { useUnifiedTopology: true }, async (err, db) => {
    if (err) return err

    console.log('connected to db')
  })

  // for deprecation warning
  mongo.set('useFindAndModify', false)

  if(!process.REMOVED.NODE_ENV){ mongo.set('debug', true) }
  mongo.set('useCreateIndex', true)

  mongo.connection
    .once('open', () => console.log('Mongodb running'))
    .on('error', err => console.error(err))
}
