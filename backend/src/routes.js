import express from 'express'
import {
  createPost,
  listPosts,
  getPost,
  addReply,
  upvotePost,
  setAnswered
} from './store.js'
import { authMiddleware } from './auth/jwt.js'

export function createRouter(io) {
  const router = express.Router()

  router.get('/health', (_, res) => res.json({ ok: true }))

  router.get('/posts', (req, res) => {
    const sort = req.query.sort === 'votes' ? 'votes' : 'latest'
    const q = String(req.query.q || '')
    const items = listPosts({ sort, q })
    res.json({ items })
  })

  router.post('/posts', authMiddleware, (req, res) => {
    const { title, content, author } = req.body || {}
    if (!title || !content) return res.status(400).json({ error: 'title and content required' })
    const post = createPost({ title, content, author })
    io.emit('post:created', post)
    res.status(201).json(post)
  })

  router.get('/posts/:id', (req, res) => {
    const post = getPost(req.params.id)
    if (!post) return res.status(404).json({ error: 'not found' })
    res.json(post)
  })

  router.post('/posts/:id/reply', authMiddleware, (req, res) => {
    const { content, author } = req.body || {}
    if (!content) return res.status(400).json({ error: 'content required' })
    const reply = addReply(req.params.id, { content, author })
    if (!reply) return res.status(404).json({ error: 'not found' })
    io.emit('reply:created', { postId: req.params.id, reply })
    res.status(201).json(reply)
  })

  router.post('/posts/:id/upvote', authMiddleware, (req, res) => {
    const post = upvotePost(req.params.id)
    if (!post) return res.status(404).json({ error: 'not found' })
    io.emit('post:updated', post)
    res.json(post)
  })

  router.post('/posts/:id/answered', authMiddleware, (req, res) => {
    const { answered } = req.body || {}
    const post = setAnswered(req.params.id, answered)
    if (!post) return res.status(404).json({ error: 'not found' })
    io.emit('post:updated', post)
    res.json(post)
  })

  return router
}


