import bcrypt from 'bcryptjs'
import { UserModel } from '../models/User.js'

export async function createUser({ name, email, password }) {
  const existing = await UserModel.findOne({ email: email.toLowerCase() })
  if (existing) throw new Error('Email already in use')
  const passwordHash = await bcrypt.hash(password, 10)
  const doc = await UserModel.create({ name, email: email.toLowerCase(), passwordHash })
  return { id: String(doc._id), name: doc.name, email: doc.email }
}

export async function verifyUser({ email, password }) {
  const doc = await UserModel.findOne({ email: email.toLowerCase() })
  if (!doc) return null
  const ok = await bcrypt.compare(password, doc.passwordHash)
  if (!ok) return null
  return { id: String(doc._id), name: doc.name, email: doc.email }
}

export async function getUserById(id) {
  const doc = await UserModel.findById(id)
  return doc ? { id: String(doc._id), name: doc.name, email: doc.email } : null
}


