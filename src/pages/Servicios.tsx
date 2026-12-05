import { Section } from '../components/Section'
import { Card } from '../components/Card'
import { categorias } from '../data/servicios'

export function Servicios() {
  return (
    <Section tono="gris">
      <h1 className="text-3xl font-extrabold">Servicios</h1>
      {categorias.map((cat) => (
        <div key={cat.id} className="mt-10">
          <h2 className="text-xl font-bold">{cat.titulo}</h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cat.servicios.map((srv) => (
              <li key={srv.nombre}>
                <Card>
                  <h3 className="font-semibold">{srv.nombre}</h3>
                  {srv.descripcion && <p className="mt-1 text-sm">{srv.descripcion}</p>}
                </Card>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Section>
  )
}
