import { Section } from '../components/Section'
import { Card } from '../components/Card'
import { WhatsAppButton } from '../components/WhatsAppButton'
import { ContactForm } from '../components/ContactForm'
import { site, whatsappUrl } from '../data/site'

export function Contacto() {
  const mostrarForm = site.formularioActivo || import.meta.env.DEV
  return (
    <>
      <Section tono="oscuro">
        <h1 className="text-4xl font-extrabold">Contacto</h1>
        <p className="mt-4 max-w-2xl text-lg text-white/75">
          Cuéntanos tu idea o duda. Si no estás seguro de qué necesitas, te orientamos.
        </p>
      </Section>
      <Section tono="gris">
        <div className="grid gap-6 md:grid-cols-2">
          {whatsappUrl() && (
            <Card>
              <h2 className="text-xl font-bold">Escríbenos directo</h2>
              <p className="mt-2 text-sm text-text/70">La forma más rápida de platicar con nosotros.</p>
              <div className="mt-5">
                <WhatsAppButton />
              </div>
            </Card>
          )}
          {mostrarForm && (
            <Card>
              <h2 className="text-xl font-bold">Déjanos tus datos</h2>
              {!site.formularioActivo && (
                <p className="mt-2 rounded bg-amber-100 px-3 py-2 text-xs text-amber-900">
                  Vista de desarrollo: el formulario aún no envía datos y no se muestra en producción.
                </p>
              )}
              <div className="mt-5">
                <ContactForm />
              </div>
            </Card>
          )}
        </div>
      </Section>
    </>
  )
}
