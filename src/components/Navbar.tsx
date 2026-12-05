import { navegacion, site } from '../data/site'

export function Navbar() {
  const actual = window.location.pathname.replace(/index\.html$/, '')
  return (
    <header className="bg-ink text-white">
      <nav aria-label="Principal" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4">
        <a href="/" className="font-heading text-lg font-bold">
          {site.nombre}
        </a>
        <ul className="flex flex-wrap gap-5 text-sm">
          {navegacion.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                aria-current={actual === item.href ? 'page' : undefined}
                className={actual === item.href ? 'text-turquoise' : 'hover:text-turquoise'}
              >
                {item.nombre}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
