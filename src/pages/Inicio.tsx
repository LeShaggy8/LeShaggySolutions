import { Section } from '../components/Section'
import { Button } from '../components/Button'
import { hero, comoTrabajamos } from '../data/inicio'

export function Inicio() {
  return (
    <>
      <Section tono="oscuro">
        <h1 className="max-w-3xl text-4xl font-extrabold md:text-5xl">{hero.titulo}</h1>
        <p className="mt-4 max-w-2xl text-white/80">{hero.descripcion}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={hero.botones[0].href}>{hero.botones[0].texto}</Button>
          <Button href={hero.botones[1].href} variante="secundario">
            {hero.botones[1].texto}
          </Button>
        </div>
      </Section>
      <Section tono="claro">
        <h2 className="text-2xl font-bold">Servicios</h2>
        <p className="mt-2">[Marcador: resumen de las 4 categorías — etapa 5]</p>
      </Section>
      <Section tono="gris">
        <h2 className="text-2xl font-bold">Cómo trabajamos</h2>
        <ol className="mt-4 flex flex-wrap gap-4">
          {comoTrabajamos.map((paso) => (
            <li key={paso}>{paso}</li>
          ))}
        </ol>
      </Section>
      <Section tono="claro">
        <h2 className="text-2xl font-bold">Proyectos</h2>
        <p className="mt-2">[Marcador — etapa 5]</p>
      </Section>
      <Section tono="gris">
        <h2 className="text-2xl font-bold">Sobre nosotros</h2>
        <p className="mt-2">[Marcador — etapa 5]</p>
      </Section>
      <Section tono="oscuro">
        <h2 className="text-2xl font-bold">Contacto</h2>
        <p className="mt-2">[Marcador — etapa 5]</p>
      </Section>
    </>
  )
}
