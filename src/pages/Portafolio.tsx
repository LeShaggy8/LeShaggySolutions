import { Section } from '../components/Section'
import { Card } from '../components/Card'
import { proyectos } from '../data/portafolio'

export function Portafolio() {
  return (
    <Section tono="gris">
      <h1 className="text-3xl font-extrabold">Portafolio</h1>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {proyectos.map((p) => (
          <li key={p.nombre}>
            <Card>
              <h2 className="font-semibold">{p.nombre}</h2>
              {p.descripcion && <p className="mt-1 text-sm">{p.descripcion}</p>}
              {p.url && (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold underline">
                  Ver proyecto
                </a>
              )}
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  )
}
