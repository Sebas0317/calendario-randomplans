import type { EventCategory, EventStatus, CategoryMeta, CommunityConfig } from '../types'

export const COMMUNITY_CONFIG: CommunityConfig = {
  name: 'Random Plans',
  slogan: 'Caos organizado 🎲',
  subtitle: 'Planes reales para gente real en Bogotá.',
  whatsappGroupUrl: 'https://chat.whatsapp.com/DI10F3Yaq8XJAsxML4XmKQ',
  whatsappContactUrl: 'https://chat.whatsapp.com/DI10F3Yaq8XJAsxML4XmKQ',
  instagramUrl: 'https://instagram.com/randomplansbogota',
  tiktokUrl: 'https://tiktok.com/@randomplansbogota',
}

export const CATEGORIES_META: Record<EventCategory, CategoryMeta> = {
  Deportes: {
    name: 'Deportes',
    label: 'Deportes',
    emoji: '⚽',
    color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    badgeBg: 'bg-emerald-100 text-emerald-800',
    badgeText: 'text-emerald-700',
    border: 'border-emerald-300',
    cardBg: 'from-emerald-500/10 to-teal-500/5',
  },
  Gaming: {
    name: 'Gaming',
    label: 'Gaming',
    emoji: '🎮',
    color: 'text-indigo-700 bg-indigo-50 border-indigo-200',
    badgeBg: 'bg-indigo-100 text-indigo-800',
    badgeText: 'text-indigo-700',
    border: 'border-indigo-300',
    cardBg: 'from-indigo-500/10 to-purple-500/5',
  },
  Comida: {
    name: 'Comida',
    label: 'Comida',
    emoji: '🍔',
    color: 'text-amber-700 bg-amber-50 border-amber-200',
    badgeBg: 'bg-amber-100 text-amber-800',
    badgeText: 'text-amber-700',
    border: 'border-amber-300',
    cardBg: 'from-amber-500/10 to-orange-500/5',
  },
  Cine: {
    name: 'Cine',
    label: 'Cine',
    emoji: '🎬',
    color: 'text-rose-700 bg-rose-50 border-rose-200',
    badgeBg: 'bg-rose-100 text-rose-800',
    badgeText: 'text-rose-700',
    border: 'border-rose-300',
    cardBg: 'from-rose-500/10 to-pink-500/5',
  },
  Ciclismo: {
    name: 'Ciclismo',
    label: 'Ciclismo',
    emoji: '🚲',
    color: 'text-cyan-700 bg-cyan-50 border-cyan-200',
    badgeBg: 'bg-cyan-100 text-cyan-800',
    badgeText: 'text-cyan-700',
    border: 'border-cyan-300',
    cardBg: 'from-cyan-500/10 to-sky-500/5',
  },
  Caminatas: {
    name: 'Caminatas',
    label: 'Caminatas',
    emoji: '🥾',
    color: 'text-lime-800 bg-lime-50 border-lime-200',
    badgeBg: 'bg-lime-100 text-lime-900',
    badgeText: 'text-lime-800',
    border: 'border-lime-300',
    cardBg: 'from-lime-500/10 to-green-500/5',
  },
  Música: {
    name: 'Música',
    label: 'Música',
    emoji: '🎵',
    color: 'text-violet-700 bg-violet-50 border-violet-200',
    badgeBg: 'bg-violet-100 text-violet-800',
    badgeText: 'text-violet-700',
    border: 'border-violet-300',
    cardBg: 'from-violet-500/10 to-purple-500/5',
  },
  Social: {
    name: 'Social',
    label: 'Social',
    emoji: '🎉',
    color: 'text-fuchsia-700 bg-fuchsia-50 border-fuchsia-200',
    badgeBg: 'bg-fuchsia-100 text-fuchsia-800',
    badgeText: 'text-fuchsia-700',
    border: 'border-fuchsia-300',
    cardBg: 'from-fuchsia-500/10 to-rose-500/5',
  },
  Otros: {
    name: 'Otros',
    label: 'Otros',
    emoji: '🎲',
    color: 'text-slate-700 bg-slate-100 border-slate-200',
    badgeBg: 'bg-slate-200 text-slate-800',
    badgeText: 'text-slate-700',
    border: 'border-slate-300',
    cardBg: 'from-slate-500/10 to-gray-500/5',
  },
}

export const STATUS_META: Record<
  EventStatus,
  { label: string; iconEmoji: string; dotClass: string; badgeClass: string }
> = {
  Confirmado: {
    label: 'Confirmado',
    iconEmoji: '🟢',
    dotClass: 'bg-emerald-500 ring-emerald-300',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-1 ring-emerald-500/20',
  },
  'Por confirmar': {
    label: 'Por confirmar',
    iconEmoji: '🟡',
    dotClass: 'bg-amber-500 ring-amber-300',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200 ring-1 ring-amber-500/20',
  },
  Cancelado: {
    label: 'Cancelado',
    iconEmoji: '🔴',
    dotClass: 'bg-rose-500 ring-rose-300',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200 ring-1 ring-rose-500/20',
  },
  Finalizado: {
    label: 'Finalizado',
    iconEmoji: '⚪',
    dotClass: 'bg-slate-400 ring-slate-200',
    badgeClass: 'bg-slate-100 text-slate-600 border-slate-200 ring-1 ring-slate-400/20',
  },
}

export const ALL_CATEGORIES: EventCategory[] = [
  'Deportes',
  'Gaming',
  'Comida',
  'Cine',
  'Ciclismo',
  'Caminatas',
  'Música',
  'Social',
  'Otros',
]

export const ALL_STATUSES: EventStatus[] = [
  'Confirmado',
  'Por confirmar',
  'Cancelado',
  'Finalizado',
]
