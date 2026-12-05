import { MessageCircle } from 'lucide-react'
import { Button } from './Button'
import { whatsappUrl } from '../data/site'

// No se renderiza hasta que exista el número de WhatsApp (pendiente).
export function WhatsAppButton({ texto = 'Escríbenos por WhatsApp' }: { texto?: string }) {
  const url = whatsappUrl()
  if (!url) return null
  return (
    <Button href={url} target="_blank" rel="noopener noreferrer">
      <MessageCircle size={18} className="mr-2" /> {texto}
    </Button>
  )
}
