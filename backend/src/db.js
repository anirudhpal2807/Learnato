import mongoose from 'mongoose'

const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://localhost:27017/learnato'
const MONGO_DB_NAME = process.env.MONGO_DB_NAME // optional; forces db name if URI omits it

export async function connectToDatabase() {
  if (mongoose.connection.readyState === 1) return mongoose.connection
  mongoose.set('strictQuery', true)
  const conn = await mongoose.connect(MONGO_URI, MONGO_DB_NAME ? { dbName: MONGO_DB_NAME } : undefined)
  const dbName = conn.connection.name
  const safeUri = sanitizeMongoUri(MONGO_URI)
  console.log(`[DB] Connected to: ${safeUri}\n[DB] Database: ${dbName}`)
  return conn.connection
}

function sanitizeMongoUri(uri) {
  try {
    // Hide password if present: mongodb[srv]://user:pass@host/db
    return uri.replace(/(mongodb(?:\+srv)?:\/\/)([^:@/]+)(?::[^@/]+)?@/i, '$1$2:***@')
  } catch {
    return uri
  }
}


