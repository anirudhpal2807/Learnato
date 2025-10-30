"use client"
import { NavBar } from './NavBar'
import { useRouter } from 'next/navigation'
export function Hero({ onGetStarted }: { onGetStarted: () => void }) {
  const router = useRouter()
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 to-slate-800 text-white min-h-screen flex items-center">
      <NavBar />
      <div className="absolute inset-0 -z-10 opacity-40" aria-hidden>
        <div className="pointer-events-none absolute left-1/2 top-[-10%] -translate-x-1/2 blur-3xl">
          <div className="h-80 w-[60rem] rounded-full bg-indigo-600/40" />
        </div>
      </div>
      <div className="w-full px-6 py-16 md:py-24 md:px-12 text-center">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
            Empower Learning Through Conversation
          </h1>
          <p className="mt-6 text-slate-300 md:text-lg">
            Build a real-time discussion forum where learners and instructors connect, share ideas, and grow together — powered by Node.js, React, and Tailwind CSS.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <button onClick={() => {
              const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
              if (token) onGetStarted()
              else router.push('/signup')
            }} className="btn-primary">
              Get started
            </button>
            <a href="#forum" className="btn-ghost text-white/90 border border-white/20">Learn more →</a>
          </div>
        </div>
      </div>
    </section>
  )
}


