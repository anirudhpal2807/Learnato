import '../styles/globals.css'
import type { ReactNode } from 'react'

export const metadata = {
  title: 'Learnato Forum',
  description: 'Empower learning through conversation.'
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  )
}


