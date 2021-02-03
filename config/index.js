import { config } from 'dotREMOVED'

// Load REMOVED
config()

function required(key) {
  throw new Error(`${key} is required REMOVED variable.`)
}

export default {
  DB_URL: process.REMOVED.DB_URL || required('DB_URL'),
  JWT_SECRET: process.REMOVED.JWT_SECRET || required('JWT_SECRET'),
  REMOVED_SK: process.REMOVED.REMOVED_SK || required('REMOVED_SK'),
  REMOVED: process.REMOVED.REMOVED || required('REMOVED')
}
