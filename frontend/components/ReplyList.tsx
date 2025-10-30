"use client"

import { useState } from 'react'
import { api } from '../lib/api'

type Reply = { id: string; content: string; author: string; createdAt: string }

export function ReplyList({ postId, replies, onAdded }: { postId: string; replies: Reply[]; onAdded: () => void }) {
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit() {
    if (!content.trim()) return
    setLoading(true)
    const author = localStorage.getItem('username') || 'Anonymous'
    await api.addReply(postId, { content, author })
    setContent('')
    setLoading(false)
    onAdded()
  }

  return (
    <div className="space-y-3">
      <div className="card p-4">
        <div className="text-sm font-semibold mb-2">Add Reply</div>
        <textarea
          value={content}
          onChange={e => setContent(e.target.value)}
          rows={3}
          placeholder="Write your reply..."
          className="w-full rounded border border-gray-300 px-3 py-2"
        />
        <div className="flex justify-end mt-2">
          <button disabled={loading} className="btn-primary" onClick={submit}>{loading ? 'Posting...' : 'Reply'}</button>
        </div>
      </div>

      <div className="space-y-2">
        {replies.map(r => (
          <div key={r.id} className="card p-3">
            <div className="text-gray-800 whitespace-pre-wrap">{r.content}</div>
            <div className="text-xs text-gray-500 mt-1">By {r.author} • {new Date(r.createdAt).toLocaleString()}</div>
          </div>
        ))}
        {replies.length === 0 && <div className="text-gray-500 text-center">No replies yet.</div>}
      </div>
    </div>
  )
}


