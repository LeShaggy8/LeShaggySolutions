import { ArrowRight } from 'lucide-react'
import { Section } from '../components/Section'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { HeroVisual } from '../components/HeroVisual'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { hero } from '../data/inicio'
import { categorias } from '../data/servicios'
import { iconoCategoria } from '../data/iconos'
import { pasos, presentacion } from '../data/nosotros'
import { proyectos } from '../data/portafolio'

export function Inicio() {
  return (
    <>
      <Section tono="oscuro">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight lg:text-5xl">{hero.titulo}</h1>
            <p className="mt-5 max-w-lg text-lg text-white/75">{hero.descripcion}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={hero.botones[0].href}>{hero.botones[0].texto}</Button>
              <Button href={hero.botones[1].href} variante="secundario">
                {hero.botones[1].texto}
              </Button>
            </div>
          </div>
          <HeroVisual />
        </div>
      </Section>

      <Section tono="claro">
        <h2 className="text-3xl font-extrabold">Lo que podemos resolver contigo</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {categorias.map((c) => {
            const Icono = iconoCategoria[c.id]
            return (
              <li key={c.id}>
                <Card className="h-full">
                  <Icono className="text-turquoise" size={28} aria-hidden="true" />
                  <h3 className="mt-3 text-lg font-bold">{c.titulo}</h3>
                  <p className="mt-1 text-sm text-text/70">{c.servicios.map((s) => s.nombre).join(', ')}.</p>
                </Card>
              </li>
            )
          })}
        </ul>
        <a href="/servicios/" className="mt-4 inline-flex items-center gap-2 py-2.5 font-semibold text-navy underline-offset-4 hover:underline">
          Ver todos los servicios <ArrowRight size={16} aria-hidden="true" />
        </a>
      </Section>

      <Section tono="gris">
        <h2 className="text-3xl font-extrabold">Cómo trabajamos</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

      <Section tono="claro">
        <h2 className="text-3xl font-extrabold">Proyectos</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {proyectos.map((p) => (
            <li key={p.nombre}>
              <Card>
                <h3 className="font-bold">{p.nombre}</h3>
                {p.descripcion && <p className="mt-1 text-sm text-text/70">{p.descripcion}</p>}
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block py-2.5 text-sm font-semibold underline">
                    Ver proyecto
                  </a>
                )}
              </Card>
            </li>
          ))}
        </ul>
        <a href="/portafolio/" className="mt-4 inline-flex items-center gap-2 py-2.5 font-semibold text-navy underline-offset-4 hover:underline">
          Ir al portafolio <ArrowRight size={16} aria-hidden="true" />
        </a>
      </Section>

      <Section tono="gris">
        <h2 className="text-3xl font-extrabold">Sobre nosotros</h2>
        <p className="mt-4 max-w-2xl text-lg">{presentacion}</p>
        <a href="/nosotros/" className="mt-4 inline-flex items-center gap-2 py-2.5 font-semibold text-navy underline-offset-4 hover:underline">
          Conócenos <ArrowRight size={16} aria-hidden="true" />
        </a>
      </Section>

      <Section tono="oscuro">
        <h2 className="max-w-2xl text-3xl font-extrabold">¿Tienes una idea o un problema? Platiquemos.</h2>
        <p className="mt-3 max-w-xl text-white/75">No necesitas saber exactamente qué pedir. Cuéntanos tu caso y te orientamos.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/contacto/">Cuéntanos tu idea</Button>
          <WhatsAppButton />
        </div>
      </Section>
    </>
  )
}
