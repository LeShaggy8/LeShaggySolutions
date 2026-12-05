import { categorias } from '../data/servicios'

const campo = 'mt-1 w-full rounded-lg border border-black/15 bg-white px-3 py-2.5 text-sm focus:border-turquoise'

// Estructura lista. NO envía datos: falta aprobar el servicio que los procese (hosting estático).
export function ContactForm() {
  return (
    <form className="grid gap-4" onSubmit={(e) => e.preventDefault()} noValidate>
      <label className="text-sm font-medium">
        Nombre
        <input name="nombre" required autoComplete="name" className={campo} />
      </label>
      <label className="text-sm font-medium">
        Nombre del negocio (opcional)
        <input name="negocio" autoComplete="organization" className={campo} />
      </label>
      <label className="text-sm font-medium">
        Página web o redes sociales (opcional)
        <input name="enlace" className={campo} />
      </label>
      <label className="text-sm font-medium">
        Servicio de interés
        <select name="servicio" defaultValue="" className={campo}>
          <option value="" disabled>
            Elige una opción
          </option>
          <option>No estoy seguro, necesito orientación</option>
          {categorias.map((c) => (
            <optgroup key={c.id} label={c.titulo}>
              {c.servicios.map((s) => (
                <option key={s.nombre}>{s.nombre}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <label className="text-sm font-medium">
        Cuéntanos brevemente qué necesitas
        <textarea name="descripcion" rows={4} className={campo} />
      </label>
      <button type="submit" disabled className="rounded-lg bg-turquoise px-5 py-3 text-sm font-semibold text-ink opacity-60">
        Enviar (pendiente de conectar)
      </button>
    </form>
  )
}
