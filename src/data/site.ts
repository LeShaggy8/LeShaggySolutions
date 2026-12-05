export const site = {
  nombre: 'LeShaggySolutions',
  lema: '¿Tienes un problema? Todo tiene solución. Más aún con tecnología.',
  // PENDIENTE: confirmar número y redes sociales
  whatsapp: null as string | null,
  redes: [] as { nombre: string; url: string }[],
}

export const navegacion = [
  { nombre: 'Inicio', href: '/' },
  { nombre: 'Servicios', href: '/servicios/' },
  { nombre: 'Portafolio', href: '/portafolio/' },
  { nombre: 'Nosotros', href: '/nosotros/' },
  { nombre: 'Contacto', href: '/contacto/' },
]
