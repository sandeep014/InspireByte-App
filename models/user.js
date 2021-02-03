import mongo from 'mongoose'
const { Schema, model } = mongo
import bcrypt from 'bcrypt'

const BillingHistory = mongo.Schema({
  amount: Number,
  createdAt: {
    type: Date,
    default: Date.now
  },
  description: String
}, { _id: false })

const Billing = mongo.Schema({
  customerId: String,
  last4: String,
  cardId: String
}, { _id: false })

const UserSchema = new Schema({
  password: String,
  loginCode: String,
  codeValidUntil: Date,
  affId: String,
  billing: {
    type: Billing,
    default: {}
  },
  loginTries: {
    type: Number,
    default: 0
  },
  email: {
    type: String,
    lowercase: true,
    trim: true,
    unique: true,
    sparse: true
  },
  billingHistory: {
    type: [BillingHistory],
    default: []
  },
  resetToken: {
    createdAt: Date,
    token: String
  },
  isAffiliate: Boolean,
  stripeAccId: String,
  dateRegistered: {
    type: Date,
    default: Date.now
  }
}, { strict: false })

// generating a hash
UserSchema.methods.generateHash = function(password) {
  return bcrypt.hashSync(password, bcrypt.genSaltSync(8), null)
}

// checking if password is valid
UserSchema.methods.validPassword = function(password) {
  return bcrypt.compareSync(password, this.password)
}

const User = model('User', UserSchema)

export default User
