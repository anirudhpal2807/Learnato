'use client'

import useSWR from 'swr'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { api } from '../../../lib/api'
import { socket } from '../../../lib/socket'
import { ReplyList } from '../../../components/ReplyList'

type Reply = { id: string; content: string; author: string; createdAt: string }
type Post = {
  id: string
  title: string
  content: string
  author: string
  votes: number
  answered: boolean
  createdAt: string
  updatedAt: string
  replies: Reply[]
}

export default function PostDetail({ params }: { params: { id: string } }) {
  const router = useRouter()
  const { data, error, mutate } = useSWR(['post', params.id], () => api.getPost(params.id))

  useEffect(() => {
    const refresh = () => mutate()
    socket.on('post:updated', refresh)
    socket.on('reply:created', (payload: { postId: string }) => {
      if (payload.postId === params.id) mutate()
    })
    return () => {
      socket.off('post:updated', refresh)
      socket.off('reply:created', refresh)
    }
  }, [mutate, params.id])

  if (error) return <div className="text-red-300">Failed to load</div>
  if (!data) return <div className="text-white">Loading...</div>
  const post: Post = data

  return (
    <section className="min-h-screen w-full bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <div className="mx-auto w-full max-w-3xl p-4 md:p-6 space-y-4">
        <button className="btn-ghost border border-white/20 text-white/90" onClick={() => router.back()}>&larr; Back</button>
        <div className="rounded-2xl border border-white/10 bg-white/10 backdrop-blur p-6 space-y-3">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <h1 className="text-xl md:text-2xl font-semibold">
              {post.title}
              {post.answered && <span className="ml-2 text-xs rounded bg-green-500/90 text-white px-2 py-1">Answered</span>}
            </h1>
            <div className="flex items-center gap-2">
              <button className="btn-primary" onClick={async () => { await api.upvote(post.id); mutate() }}>Upvote ({post.votes})</button>
              <button className="btn-ghost border border-white/20 text-white/90" onClick={async () => { await api.setAnswered(post.id, !post.answered); mutate() }}>{post.answered ? 'Unmark' : 'Mark as Answered'}</button>
            </div>
          </div>
          <p className="text-white/90 whitespace-pre-wrap">{post.content}</p>
          <div className="text-sm text-white/70">By {post.author} • {new Date(post.createdAt).toLocaleString()}</div>
        </div>

        <ReplyList postId={post.id} replies={post.replies} onAdded={() => mutate()} />
      </div>
    </section>
  )
}


