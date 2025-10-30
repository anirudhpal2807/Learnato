'use client'

import { useState } from 'react'
import { api } from '../../lib/api'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function SigninPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function submit() {
    setError('')
    setLoading(true)
    try {
      const { token } = await api.signin({ email, password })
      localStorage.setItem('token', token)
      router.push('/posts')
    } catch (e: any) {
      setError(e?.message || 'Sign in failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="min-h-screen w-full bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <div className="mx-auto max-w-md p-6">
        <h1 className="mb-4 text-2xl font-bold">Welcome back</h1>
        <div className="space-y-3 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
          {error && <div className="text-red-300 text-sm">{error}</div>}
          <Input placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
          <Input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
          <Button onClick={submit} disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</Button>
        </div>
        <div className="mt-3 text-sm text-white/80">
          New here? <Link href="/signup" className="underline">Create an account</Link>
        </div>
      </div>
    </section>
  )
}


