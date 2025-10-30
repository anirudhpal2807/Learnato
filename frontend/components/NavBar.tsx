"use client"

import Link from 'next/link'
import { useEffect, useState } from 'react'

export function NavBar() {
  const [name, setName] = useState('')
  const [isAuthed, setAuthed] = useState(false)
  useEffect(() => {
    const token = localStorage.getItem('token')
    setAuthed(!!token)
    const saved = localStorage.getItem('username') || ''
    setName(saved)
  }, [])
  return (
    <nav className="absolute inset-x-0 top-0 z-10">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 text-white/90">
        <div className="flex items-center gap-2">
          <span className="inline-block h-5 w-5 rounded bg-indigo-500" aria-hidden />
          <span className="font-semibold">Learnato</span>
        </div>
        <div className="hidden gap-8 md:flex">
          <Link href="#" className="hover:text-white">Product</Link>
          <Link href="#" className="hover:text-white">Features</Link>
          <Link href="#" className="hover:text-white">Marketplace</Link>
          <Link href="#" className="hover:text-white">Company</Link>
        </div>
        <div>
          {isAuthed ? (
            <button
              onClick={() => { localStorage.removeItem('token'); location.reload() }}
              className="hover:text-white inline-flex items-center gap-1"
            >
              Logout <span aria-hidden>→</span>
            </button>
          ) : (
            <Link href="/signin" className="hover:text-white inline-flex items-center gap-1">
              Log in <span aria-hidden>→</span>
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}


