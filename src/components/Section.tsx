import type { ReactNode } from 'react'

type Tono = 'claro' | 'gris' | 'oscuro'

const tonos: Record<Tono, string> = {
  claro: 'bg-white text-text',
  gris: 'bg-mist text-text',
  oscuro: 'bg-navy text-white',
}

interface Props {
  tono?: Tono
  id?: string
  children: ReactNode
}

export function Section({ tono = 'claro', id, children }: Props) {
  return (
    <section id={id} className={`${tonos[tono]} py-16 md:py-24`}>
      <div className="mx-auto w-full max-w-6xl px-5">{children}</div>
    </section>
  )
}
