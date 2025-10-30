import express from 'express'
import {
  createPost,
  listPosts,
  getPost,
  addReply,
  upvotePost,
  setAnswered
} from './store.js'
// Authentication disabled – open forum

export function createRouter(io) {
  const router = express.Router()

  router.get('/health', (_, res) => res.json({ ok: true }))

  router.get('/posts', async (req, res) => {
    const sort = req.query.sort === 'votes' ? 'votes' : 'latest'
    const q = String(req.query.q || '')
    const items = await listPosts({ sort, q })
    res.json(items)
  })

  router.post('/posts', async (req, res) => {
    const { title, content, author } = req.body || {}
    if (!title || !content) return res.status(400).json({ error: 'title and content required' })
    const post = await createPost({ title, content, author })
    io.emit('post:created', post)
    res.status(201).json(post)
  })

  router.get('/posts/:id', async (req, res) => {
    const post = await getPost(req.params.id)
    if (!post) return res.status(404).json({ error: 'not found' })
    res.json(post)
  })

  router.post('/posts/:id/reply', async (req, res) => {
    const { content, author } = req.body || {}
    if (!content) return res.status(400).json({ error: 'content required' })
    const reply = await addReply(req.params.id, { content, author })
    if (!reply) return res.status(404).json({ error: 'not found' })
    io.emit('reply:created', { postId: req.params.id, reply })
    res.status(201).json(reply)
  })

  router.post('/posts/:id/upvote', async (req, res) => {
    const post = await upvotePost(req.params.id)
    if (!post) return res.status(404).json({ error: 'not found' })
    io.emit('post:updated', post)
    res.json(post)
  })

  router.post('/posts/:id/answered', async (req, res) => {
    const { answered } = req.body || {}
    const post = await setAnswered(req.params.id, answered)
    if (!post) return res.status(404).json({ error: 'not found' })
    io.emit('post:updated', post)
    res.json(post)
  })

  return router
}


