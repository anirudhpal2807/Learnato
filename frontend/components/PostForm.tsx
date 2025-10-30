"use client"

import { useEffect, useRef, useState } from 'react'
import { api } from '../lib/api'
import { Input } from './ui/Input'
import { Textarea } from './ui/Textarea'
import { Button } from './ui/Button'

export function PostForm({ onCreated, autoFocus = false }: { onCreated: () => void; autoFocus?: boolean }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)
  const titleRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (autoFocus && titleRef.current) {
      titleRef.current.focus()
    }
  }, [autoFocus])

  async function submit() {
    if (!title.trim() || !content.trim()) return
    setLoading(true)
    const author = localStorage.getItem('username') || 'Anonymous'
    await api.createPost({ title, content, author })
    setTitle('')
    setContent('')
    setLoading(false)
    onCreated()
  }

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white/70 backdrop-blur shadow-sm p-4 md:p-5">
      <div className="mb-2 text-sm font-semibold text-slate-700">New Post</div>
      <div className="space-y-3">
        <Input
          ref={titleRef}
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Title"
        />
        <Textarea
          value={content}
          onChange={e => setContent(e.target.value)}
          placeholder="Share your question or insight..."
          rows={5}
        />
        <div className="flex items-center justify-end">
          <Button disabled={loading} onClick={submit}>{loading ? 'Posting…' : 'Post'}</Button>
        </div>
      </div>
    </div>
  )
}


