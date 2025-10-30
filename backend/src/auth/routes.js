import express from 'express'
import { createUser, verifyUser, getUserById } from './users.js'
import { signJwt, authMiddleware } from './jwt.js'

export function createAuthRouter() {
  const router = express.Router()

  router.get('/health', (_req, res) => res.json({ ok: true }))

  router.post('/signup', async (req, res) => {
    try {
      const { name, email, password } = req.body || {}
      if (!name || !email || !password) return res.status(400).json({ error: 'name, email, password required' })
      const user = await createUser({ name, email, password })
      const token = signJwt({ id: user.id, email: user.email, name: user.name })
      res.status(201).json({ user, token })
    } catch (e) {
      res.status(400).json({ error: e.message })
    }
  })

  router.post('/signin', async (req, res) => {
    const { email, password } = req.body || {}
    if (!email || !password) return res.status(400).json({ error: 'email, password required' })
    const user = await verifyUser({ email, password })
    if (!user) return res.status(401).json({ error: 'invalid credentials' })
    const token = signJwt({ id: user.id, email: user.email, name: user.name })
    res.json({ user, token })
  })

  router.get('/me', authMiddleware, (req, res) => {
    const user = getUserById(req.user.id)
    if (!user) return res.status(404).json({ error: 'not found' })
    res.json({ user })
  })

  return router
}


