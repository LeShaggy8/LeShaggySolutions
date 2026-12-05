import { navegacion, site } from '../data/site'

export function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-sm md:flex-row md:justify-between">
        <div>
          <p className="font-heading font-bold text-white">{site.nombre}</p>
          <p className="mt-1 max-w-xs">{site.lema}</p>
        </div>
        <ul className="flex flex-wrap gap-5">
          {navegacion.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="inline-block py-2 hover:text-turquoise">
                {item.nombre}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
