const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000'

function getToken() {
  if (typeof window === 'undefined') return null
  return localStorage.getItem('token')
}

async function request(path: string, init?: RequestInit) {
  const token = getToken()
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(init && (init.headers as Record<string, string>)),
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  }
  const res = await fetch(`${BASE_URL}${path}`, { ...init, headers })
  if (!res.ok) throw new Error(await res.text())
  return res.json()
}

export const api = {
  async getPosts(params: { sort: 'latest' | 'votes'; q?: string }) {
    const qs = new URLSearchParams()
    qs.set('sort', params.sort)
    if (params.q) qs.set('q', params.q)
    const data = await request(`/posts?${qs.toString()}`)
    // Normalize server responses: accept either { items: [] } or []
    const items = Array.isArray(data) ? data : Array.isArray(data?.items) ? data.items : []
    return items as any[]
  },
  async createPost(body: { title: string; content: string; author: string }) {
    return request('/posts', { method: 'POST', body: JSON.stringify(body) })
  },
  async getPost(id: string) {
    return request(`/posts/${id}`)
  },
  async addReply(id: string, body: { content: string; author: string }) {
    return request(`/posts/${id}/reply`, { method: 'POST', body: JSON.stringify(body) })
  },
  async signup(body: { name: string; email: string; password: string }) {
    return request('/auth/signup', { method: 'POST', body: JSON.stringify(body) })
  },
  async signin(body: { email: string; password: string }) {
    return request('/auth/signin', { method: 'POST', body: JSON.stringify(body) })
  },
  async upvote(id: string) {
    return request(`/posts/${id}/upvote`, { method: 'POST' })
  },
  async setAnswered(id: string, answered: boolean) {
    return request(`/posts/${id}/answered`, { method: 'POST', body: JSON.stringify({ answered }) })
  }
}


