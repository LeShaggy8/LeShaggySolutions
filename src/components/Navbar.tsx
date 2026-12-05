import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navegacion } from '../data/site'

export function Navbar() {
  const [abierto, setAbierto] = useState(false)
  const actual = window.location.pathname.replace(/index\.html$/, '')
  return (
    <header className="sticky top-0 z-50 bg-ink/95 text-white backdrop-blur">
      <nav aria-label="Principal" className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="/" className="inline-block py-2 font-heading text-lg font-extrabold tracking-tight">
          Le<span className="text-turquoise">Shaggy</span>Solutions
        </a>
        <button
          type="button"
          className="-mr-2 rounded-md p-3 md:hidden"
          aria-expanded={abierto}
          aria-controls="menu-principal"
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setAbierto(!abierto)}
        >
          {abierto ? <X size={22} /> : <Menu size={22} />}
        </button>
        <ul
          id="menu-principal"
          className={`${abierto ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col gap-1 border-b border-white/10 bg-ink px-5 pb-5 text-sm md:static md:flex md:flex-row md:gap-7 md:bg-transparent md:p-0`}
        >
          {navegacion.map((item) => {
            const activo = actual === item.href
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={activo ? 'page' : undefined}
                  className={`block py-2 transition-colors ${activo ? 'font-semibold text-turquoise' : 'text-white/80 hover:text-turquoise'}`}
                >
                  {item.nombre}
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
