import express from 'express'
import dbConfig from './config/db'
import configMiddlewares from './config/middlewares'
import cors from 'cors'
import http from 'http'
import path from 'path'
import { routeCreator } from './lib'
import axios from 'axios'

// use port from REMOVED or 4000 if it doesn't exist. feel free to change
const port = process.REMOVED.PORT || 4000
const app = express()

let origin = [
  'https://simplifyrei.net',
  'https://www.simplifyrei.net',
]

// temporarily let localhost
if(!process.REMOVED.NODE_ENV) {
  origin.push('http://localhost:3000')
  origin.push('http://localhost:4500')
}

// add your cors
app.use(
  '*',
  cors({
    origin: origin,
  })
)

dbConfig(app)
app.use(express.static(path.join(__dirname, './web/build')))

configMiddlewares(app)
/*
  routeCreator reads every folder in API, loops in them
  then for each file dynamically generates endpoints
  lets say folder name is todos and file name is add and method is post
  results in a post endpoint at APP_URL/todos/add
*/
app.use(routeCreator())

const server = http.Server(app)

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, './web/build', 'index.html'))
})

server.listen(port, () => console.log(`App listening on port ${port}`))
