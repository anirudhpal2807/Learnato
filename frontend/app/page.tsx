'use client'

import useSWR from 'swr'
import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { PostForm } from '../components/PostForm'
import { PostCard } from '../components/PostCard'
import { api } from '../lib/api'
import { socket } from '../lib/socket'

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

export default function HomePage() {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<'latest' | 'votes'>('latest')
  const { data, mutate } = useSWR<any[]>(['posts', sort, query], () => api.getPosts({ sort, q: query }))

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
    <div className="space-y-6">
      <Hero onGetStarted={() => router.push('/posts')} />
    </div>
  )
}


