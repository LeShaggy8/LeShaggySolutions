import { Section } from '../components/Section'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { presentacion, filosofia, diferenciadores, pasos } from '../data/nosotros'

export function Nosotros() {
  return (
    <>
      <Section tono="oscuro">
        <h1 className="text-4xl font-extrabold">Nosotros</h1>
        <p className="mt-4 max-w-2xl text-lg text-white/75">{presentacion}</p>
      </Section>
      <Section tono="claro">
        <h2 className="text-2xl font-extrabold">Nuestra filosofía</h2>
        <p className="mt-3 max-w-2xl text-lg">{filosofia}</p>
      </Section>
      <Section tono="gris">
        <h2 className="text-2xl font-extrabold">Lo que nos distingue</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {diferenciadores.map((d) => (
            <li key={d.titulo}>
              <Card className="h-full">
                <h3 className="font-bold">{d.titulo}</h3>
                <p className="mt-1 text-sm text-text/70">{d.texto}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
      <Section tono="claro">
        <h2 className="text-2xl font-extrabold">Cómo trabajamos</h2>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pasos.map((p, i) => (
            <li key={p.titulo}>
              <Card className="h-full">
                <span className="font-heading text-2xl font-extrabold text-turquoise">{i + 1}</span>
                <h3 className="mt-2 font-bold">{p.titulo}</h3>
                <p className="mt-1 text-sm text-text/70">{p.texto}</p>
              </Card>
            </li>
          ))}
        </ol>
      </Section>
      <Section tono="oscuro">
        <h2 className="text-2xl font-extrabold">¿Platicamos?</h2>
        <div className="mt-5">
          <Button href="/contacto/">Cuéntanos tu idea</Button>
        </div>
      </Section>
    </>
  )
}
