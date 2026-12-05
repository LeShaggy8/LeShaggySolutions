import { StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { Layout } from './components/Layout'
import './styles/index.css'

export function mount(page: ReactNode) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <Layout>{page}</Layout>
    </StrictMode>,
  )
}
