'use client'

import useSWR from 'swr'
import { useEffect, useMemo, useState } from 'react'
import { Header } from '../../components/Header'
import { PostCard } from '../../components/PostCard'
import { api } from '../../lib/api'
import { socket } from '../../lib/socket'
import Link from 'next/link'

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

export default function PostsListPage() {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<'latest' | 'votes'>('latest')
  const { data, mutate } = useSWR(['posts', sort, query], () => api.getPosts({ sort, q: query }))

  useEffect(() => {
    const onCreated = () => mutate()
    const onUpdated = () => mutate()
    const onReply = () => mutate()
    socket.on('post:created', onCreated)
    socket.on('post:updated', onUpdated)
    socket.on('reply:created', onReply)
    return () => {
      socket.off('post:created', onCreated)
      socket.off('post:updated', onUpdated)
      socket.off('reply:created', onReply)
    }
  }, [mutate])

  const items = useMemo<Post[]>(() => (Array.isArray(data) ? data : []), [data])

  return (
    <section className="min-h-screen w-full bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <div className="mx-auto w-full max-w-7xl p-4 md:p-6 space-y-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Link href="/create-post" className="btn-primary">Add Question</Link>
        </div>
        <div className="flex-1">
          <Header query={query} onQueryChange={setQuery} sort={sort} onSortChange={setSort} />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(p => (
          <PostCard key={p.id} post={p} onChange={() => mutate()} />
        ))}
      </div>
      {items.length === 0 && (
        <div className="card p-6 text-center text-gray-300 bg-white/10 border-white/10">No posts found.</div>
      )}
      </div>
    </section>
  )
}


