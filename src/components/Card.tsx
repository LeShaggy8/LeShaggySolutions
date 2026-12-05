import type { ReactNode } from 'react'

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-xl border border-black/5 bg-white p-5 shadow-sm ${className}`}>{children}</div>
}
