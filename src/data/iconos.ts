import {
  AppWindow, BookOpen, Bot, BrainCircuit, Building2, Cpu, FileBarChart, Globe, HardDrive,
  Layers, Lightbulb, MessageCircle, Plug, Search, Settings2, UtensilsCrossed, Bell, Wrench, Sparkles, Workflow,
  type LucideIcon,
} from 'lucide-react'

export const iconoServicio: Record<string, LucideIcon> = {
  'Landing Pages': AppWindow,
  'Sitios Web Empresariales': Building2,
  'Catálogos Digitales': BookOpen,
  'Menús Digitales': UtensilsCrossed,
  'Chatbots Inteligentes': Bot,
  'Automatización de WhatsApp': MessageCircle,
  'Asistentes de IA Personalizados': Sparkles,
  'Implementación de IA en Negocios': BrainCircuit,
  'Automatización de Procesos': Workflow,
  'Automatización de Reportes y Registros': FileBarChart,
  'Integración de Herramientas Digitales': Plug,
  'Notificaciones y Recordatorios Automáticos': Bell,
  'Asesoramiento Tecnológico': Lightbulb,
  'Digitalización de Negocios': Layers,
  'Configuración y Soporte de Software': Settings2,
  'Asesoramiento en Hardware': HardDrive,
  'Diagnóstico Informático': Search,
}

export const iconoCategoria: Record<string, LucideIcon> = {
  web: Globe,
  ia: Bot,
  automatizacion: Cpu,
  asesoramiento: Wrench,
}

