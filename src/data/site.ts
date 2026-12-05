export const site = {
  nombre: 'LeShaggySolutions',
  lema: '¿Tienes un problema? Todo tiene solución. Más aún con tecnología.',
  // PENDIENTE: número en formato internacional sin "+" (ej. 524921234567) y redes sociales
  whatsapp: null as string | null,
  mensajeWhatsapp: 'Hola, vi su página y me gustaría platicar sobre una idea o problema que tengo.',
  redes: [] as { nombre: string; url: string }[],
  // El formulario solo se muestra en producción cuando exista un servicio aprobado que procese los datos.
  formularioActivo: false,
}

export const whatsappUrl = (mensaje = site.mensajeWhatsapp) =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensaje)}` : null

export const navegacion = [
  { nombre: 'Inicio', href: '/' },
  { nombre: 'Servicios', href: '/servicios/' },
  { nombre: 'Portafolio', href: '/portafolio/' },
  { nombre: 'Nosotros', href: '/nosotros/' },
  { nombre: 'Contacto', href: '/contacto/' },
]
