'use client'

import { PostForm } from '../../components/PostForm'
import Link from 'next/link'

export default function CreatePostPage() {
  return (
    <section className="min-h-screen w-full bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <div className="mx-auto max-w-3xl p-4 md:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Create a New Post</h1>
          <Link href="/posts" className="btn-ghost border border-white/20 text-white/90">← Back to Posts</Link>
        </div>
        <PostForm autoFocus onCreated={() => { /* stay on page after create */ }} />
      </div>
    </section>
  )
}


