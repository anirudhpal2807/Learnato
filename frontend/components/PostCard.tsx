"use client"

import Link from 'next/link'
import { api } from '../lib/api'

type Post = {
  id: string
  title: string
  content: string
  author: string
  votes: number
  answered: boolean
  createdAt: string
  updatedAt: string
  replies: { id: string }[]
}

export function PostCard({ post, onChange }: { post: Post; onChange: () => void }) {
  // Use a deterministic placeholder image based on post id
  const cover = `https://picsum.photos/seed/${encodeURIComponent(post.id)}/600/800`

  return (
    <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-slate-900/40 shadow-sm transition-transform duration-200 hover:scale-[1.01]">
      <Link href={`/posts/${post.id}`} className="block">
        <div
          className="relative h-64 w-full md:h-72"
          style={{ backgroundImage: `url(${cover})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <div className="absolute inset-0 bg-black/30" />
          <div className="absolute inset-0 pointer-events-none" style={{ boxShadow: 'inset 0 0 120px rgba(0,0,0,0.45)' }} />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="text-white text-lg font-semibold drop-shadow-sm">
              {post.title}
            </div>
            <div className="mt-1 text-white/80 text-xs line-clamp-1">
              By {post.author} • {new Date(post.createdAt).toLocaleString()} • {post.replies.length} replies
            </div>
          </div>
        </div>
      </Link>

      <div className="absolute right-3 top-3 flex items-center gap-2">
        {post.answered && <span className="rounded-full bg-green-500/90 text-white text-xs px-2 py-1 shadow">Answered</span>}
        <button
          className="rounded-full bg-white/90 backdrop-blur px-3 py-1 text-xs font-semibold text-slate-800 shadow hover:bg-white"
          onClick={async (e) => { e.preventDefault(); await api.upvote(post.id); onChange() }}
        >
          Upvote ({post.votes})
        </button>
      </div>
    </div>
  )
}


