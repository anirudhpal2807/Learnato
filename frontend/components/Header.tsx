"use client"

import { useEffect, useState } from 'react'
import { Input } from './ui/Input'

export function Header({ query, onQueryChange, sort, onSortChange }: {
  query: string
  onQueryChange: (v: string) => void
  sort: 'latest' | 'votes'
  onSortChange: (v: 'latest' | 'votes') => void
}) {
  const [name, setName] = useState('')
  useEffect(() => {
    const saved = localStorage.getItem('username') || ''
    setName(saved)
  }, [])

  return (
    <header className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <h1 className="text-2xl font-bold text-white">Learnato Forum</h1>
      <div className="flex flex-col gap-2 md:flex-row md:items-center">
        <div className="w-full md:w-64">
          <Input
            value={query}
            onChange={e => onQueryChange(e.target.value)}
            placeholder="Search posts..."
          />
        </div>
        <select
          value={sort}
          onChange={e => onSortChange(e.target.value as 'latest' | 'votes')}
          className="rounded-lg border border-white/10 bg-white/80 backdrop-blur px-3 py-2 text-gray-900 shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40"
        >
          <option value="latest">Latest</option>
          <option value="votes">Top (Votes)</option>
        </select>
        <div className="w-full md:w-48">
          <Input
            value={name}
            onChange={e => setName(e.target.value)}
            onBlur={() => localStorage.setItem('username', name || 'Anonymous')}
            placeholder="Your name"
          />
        </div>
      </div>
    </header>
  )
}


