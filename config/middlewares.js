import helmet from 'helmet'
import bodyParser from 'body-parser'
import jwt from 'express-jwt'
import config from './'

export default app => {
  // // always does auth with JWT, except the paths you write below
  app.use(
    jwt({ secret: config.JWT_SECRET })
      .unless({
        // we have no JWT in login/signup etc. routes
        // so we tell app not to try auth with JWT
        path: [
          '/',
          '/api/docusign/esignature',
          '/api/users/login',
          '/api/users/signup',
          '/api/users/sendCode',
          '/api/users/register',
          '/api/users/checkResetToken',
          '/api/users/forgotPassword',
          '/api/users/resetPassword',
          '/api/search/search',
          '/api/services/bulkLookup',
          '/api/services/stripe',
          '/api/billingHistory',

          /\/resetPassword/i,
          '/become-affiliate',
          '/billingHistory'
        ]
      })
  )
  app.use(bodyParser.json({ limit: '50mb' }))
  app.use(bodyParser.urlencoded({ extended: false }))
  app.use(helmet()) // for some out of the box security
}
