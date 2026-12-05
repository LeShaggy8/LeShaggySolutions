import type { AnchorHTMLAttributes } from 'react'

type Variante = 'primario' | 'secundario'

const estilos: Record<Variante, string> = {
  primario: 'bg-turquoise text-ink hover:brightness-110',
  secundario: 'border border-current hover:bg-white/10',
}

interface Props extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variante?: Variante
}

export function Button({ variante = 'primario', className = '', ...props }: Props) {
  return (
    <a
      className={`inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition ${estilos[variante]} ${className}`}
      {...props}
    />
  )
}
