'use client'

import { useState } from 'react'
import { api } from '../../lib/api'
import { Input } from '../../components/ui/Input'
import { Button } from '../../components/ui/Button'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function SignupPage() {
  const router = useRouter()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function submit() {
    setError('')
    setLoading(true)
    try {
      const { token } = await api.signup({ name, email, password })
      localStorage.setItem('token', token)
      router.push('/posts')
    } catch (e: any) {
      setError(e?.message || 'Signup failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="min-h-screen w-full bg-gradient-to-b from-slate-900 to-slate-800 text-white">
      <div className="mx-auto max-w-md p-6">
        <h1 className="mb-4 text-2xl font-bold">Create your account</h1>
        <div className="space-y-3 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
          {error && <div className="text-red-300 text-sm">{error}</div>}
          <Input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
          <Input placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
          <Input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
          <Button onClick={submit} disabled={loading}>{loading ? 'Signing up…' : 'Sign up'}</Button>
        </div>
        <div className="mt-3 text-sm text-white/80">
          Already have an account? <Link href="/signin" className="underline">Sign in</Link>
        </div>
      </div>
    </section>
  )
}


