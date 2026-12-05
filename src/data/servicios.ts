// Nombres tomados de CONTEXT.md. Las descripciones están pendientes: no se inventan hasta que estén documentadas.
export interface Servicio {
  nombre: string
  descripcion: string | null
}
export interface CategoriaServicios {
  id: string
  titulo: string
  servicios: Servicio[]
}

const s = (nombre: string): Servicio => ({ nombre, descripcion: null })

export const categorias: CategoriaServicios[] = [
  {
    id: 'web',
    titulo: 'Desarrollo web y presencia digital',
    servicios: [s('Landing Pages'), s('Sitios Web Empresariales'), s('Catálogos Digitales'), s('Menús Digitales')],
  },
  {
    id: 'ia',
    titulo: 'Inteligencia artificial y asistentes virtuales',
    servicios: [
      s('Chatbots Inteligentes'),
      s('Automatización de WhatsApp'),
      s('Asistentes de IA Personalizados'),
      s('Implementación de IA en Negocios'),
    ],
  },
  {
    id: 'automatizacion',
    titulo: 'Automatización de tareas y procesos',
    servicios: [
      s('Automatización de Procesos'),
      s('Automatización de Reportes y Registros'),
      s('Integración de Herramientas Digitales'),
      s('Notificaciones y Recordatorios Automáticos'),
    ],
  },
  {
    id: 'asesoramiento',
    titulo: 'Asesoramiento y soluciones informáticas',
    servicios: [
      s('Asesoramiento Tecnológico'),
      s('Digitalización de Negocios'),
      s('Configuración y Soporte de Software'),
      s('Asesoramiento en Hardware'),
      s('Diagnóstico Informático'),
    ],
  },
]
