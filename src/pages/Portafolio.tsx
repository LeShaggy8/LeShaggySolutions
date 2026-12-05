import { ExternalLink, Image } from 'lucide-react'
import { Section } from '../components/Section'
import { Card } from '../components/Card'
import { proyectos } from '../data/portafolio'

export function Portafolio() {
  return (
    <>
      <Section tono="oscuro">
        <h1 className="text-4xl font-extrabold">Portafolio</h1>
        <p className="mt-4 max-w-2xl text-lg text-white/75">Proyectos y ejemplos de lo que podemos construir.</p>
      </Section>
      <Section tono="gris">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {proyectos.map((p) => (
            <li key={p.nombre}>
              <Card className="h-full overflow-hidden !p-0">
                {p.imagen ? (
                  <img src={p.imagen} alt={`Captura de ${p.nombre}`} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                ) : (
                  <div className="flex aspect-[16/10] items-center justify-center bg-navy text-white/40" aria-hidden="true">
                    <Image size={36} />
                  </div>
                )}
                <div className="p-5">
                  <h2 className="text-lg font-bold">{p.nombre}</h2>
                  {p.tipo && <p className="mt-0.5 text-sm font-medium text-navy">{p.tipo}</p>}
                  {p.descripcion && <p className="mt-2 text-sm text-text/70">{p.descripcion}</p>}
                  {p.url && (
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1.5 py-2.5 text-sm font-semibold underline-offset-4 hover:underline">
                      Ver proyecto <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}
