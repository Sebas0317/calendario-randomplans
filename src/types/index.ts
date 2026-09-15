export type EventCategory =
  | 'Deportes'
  | 'Gaming'
  | 'Comida'
  | 'Cine'
  | 'Ciclismo'
  | 'Caminatas'
  | 'Música'
  | 'Social'
  | 'Otros'

export type EventStatus =
  | 'Confirmado'
  | 'Por confirmar'
  | 'Cancelado'
  | 'Finalizado'

export interface PlanEvent {
  id: string
  title: string
  description: string
  date: string // Formato YYYY-MM-DD
  time: string // Formato HH:mm o ej "7:00 PM"
  location: string
  category: EventCategory
  image?: string
  images?: string[] // Múltiples fotos del evento / galería de recuerdos
  link?: string // Enlace específico de WhatsApp o inscripción
  status: EventStatus
  extraInfo?: string // Punto de encuentro, recomendaciones, qué llevar
  createdAt?: string
  updatedAt?: string
}

export interface CategoryMeta {
  name: EventCategory
  label: string
  emoji: string
  color: string // Tailwind text & bg classes
  badgeBg: string
  badgeText: string
  border: string
  cardBg: string
}

export interface CommunityConfig {
  name: string
  slogan: string
  subtitle: string
  whatsappGroupUrl: string
  whatsappContactUrl: string
  instagramUrl?: string
  tiktokUrl?: string
}
