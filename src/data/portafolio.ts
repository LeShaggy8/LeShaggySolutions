export interface Proyecto {
  nombre: string
  descripcion: string | null
  tipo: string | null
  imagen: string | null
  url: string | null
}

// Solo proyectos reales. No inventar proyectos, clientes ni resultados.
export const proyectos: Proyecto[] = [
  {
    nombre: 'Conversion Showcase',
    descripcion: null, // PENDIENTE
    tipo: null, // PENDIENTE
    imagen: null, // PENDIENTE: captura
    url: 'https://conversion-showcase.vercel.app/',
  },
]
