import { Section } from '../components/Section'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { categorias } from '../data/servicios'
import { iconoServicio, iconoCategoria } from '../data/iconos'

export function Servicios() {
  return (
    <>
      <Section tono="oscuro">
        <h1 className="max-w-2xl text-4xl font-extrabold">Servicios</h1>
        <p className="mt-4 max-w-2xl text-lg text-white/75">
          Cuatro áreas para resolver lo que necesites. Cada proyecto se cotiza según tus necesidades.
        </p>
      </Section>
      {categorias.map((cat, i) => {
        const IconoCat = iconoCategoria[cat.id]
        return (
          <Section key={cat.id} tono={i % 2 === 0 ? 'claro' : 'gris'} id={cat.id}>
            <h2 className="flex items-center gap-3 text-2xl font-extrabold">
              <IconoCat className="text-turquoise" size={28} aria-hidden="true" />
              {cat.titulo}
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {cat.servicios.map((srv) => {
                const Icono = iconoServicio[srv.nombre]
                return (
                  <li key={srv.nombre}>
                    <Card className="h-full">
                      <Icono className="text-navy" size={22} aria-hidden="true" />
                      <h3 className="mt-2 font-bold">{srv.nombre}</h3>
                      {srv.descripcion && <p className="mt-1 text-sm text-text/70">{srv.descripcion}</p>}
                    </Card>
                  </li>
                )
              })}
            </ul>
          </Section>
        )
      })}
      <Section tono="oscuro">
        <h2 className="text-2xl font-extrabold">¿No sabes cuál necesitas?</h2>
        <p className="mt-2 text-white/75">Cuéntanos tu caso y te orientamos.</p>
        <div className="mt-5">
          <Button href="/contacto/">Cuéntanos tu idea</Button>
        </div>
      </Section>
    </>
  )
}
