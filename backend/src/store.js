import { PostModel } from './models/Post.js'

export async function createPost({ title, content, author }) {
  const doc = await PostModel.create({
    title: String(title || '').trim(),
    content: String(content || '').trim(),
    author: String(author || 'Anonymous')
  })
  return toPost(doc)
}

export async function listPosts({ sort = 'latest', q = '' } = {}) {
  const filter = q
    ? { $or: [
      { title: { $regex: q, $options: 'i' } },
      { content: { $regex: q, $options: 'i' } },
      { author: { $regex: q, $options: 'i' } }
    ] }
    : {}
  const sortObj = sort === 'votes' ? { votes: -1, createdAt: -1 } : { createdAt: -1 }
  const docs = await PostModel.find(filter).sort(sortObj).limit(200)
  return docs.map(toPost)
}

export async function getPost(id) {
  const doc = await PostModel.findById(id)
  return doc ? toPost(doc) : null
}

export async function addReply(postId, { content, author }) {
  const doc = await PostModel.findById(postId)
  if (!doc) return null
  doc.replies.push({ content: String(content || '').trim(), author: String(author || 'Anonymous') })
  await doc.save()
  const reply = doc.replies[doc.replies.length - 1]
  return { id: String(reply._id), content: reply.content, author: reply.author, createdAt: reply.createdAt.toISOString() }
}

export async function upvotePost(postId) {
  const doc = await PostModel.findByIdAndUpdate(postId, { $inc: { votes: 1 } }, { new: true })
  return doc ? toPost(doc) : null
}

export async function setAnswered(postId, answered) {
  const doc = await PostModel.findByIdAndUpdate(postId, { $set: { answered: Boolean(answered) } }, { new: true })
  return doc ? toPost(doc) : null
}

function toPost(doc) {
  return {
    id: String(doc._id),
    title: doc.title,
    content: doc.content,
    author: doc.author,
    votes: doc.votes,
    answered: doc.answered,
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
    replies: doc.replies.map(r => ({ id: String(r._id), content: r.content, author: r.author, createdAt: r.createdAt.toISOString() }))
  }
}


