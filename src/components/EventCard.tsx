import React from 'react'
import { Calendar, Clock, MapPin, ArrowRight } from 'lucide-react'
import type { PlanEvent } from '../types'
import { CATEGORIES_META, STATUS_META } from '../constants/categories'
import { formatFriendlyDate, formatFriendlyTime } from '../utils/dateUtils'

interface EventCardProps {
  event: PlanEvent
  onSelect: (event: PlanEvent) => void
}

export const EventCard: React.FC<EventCardProps> = ({ event, onSelect }) => {
  const catMeta = CATEGORIES_META[event.category] || CATEGORIES_META['Otros']
  const statusMeta = STATUS_META[event.status] || STATUS_META['Por confirmar']

  return (
    <div
      onClick={() => onSelect(event)}
      className="group bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:shadow-purple-900/5 hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Portada o Cabecera del plan */}
      <div className="relative h-44 sm:h-48 overflow-hidden bg-slate-100">
        {event.image ? (
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-tr ${catMeta.cardBg} flex items-center justify-center`}
          >
            <span className="text-6xl filter drop-shadow-sm group-hover:scale-110 transition-transform">
              {catMeta.emoji}
            </span>
          </div>
        )}

        {/* Gradiente sutil para legibilidad de badges */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/30 pointer-events-none" />

        {/* Badges superiores */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          {/* Badge de Categoría */}
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold bg-white/95 backdrop-blur-xs text-slate-800 shadow-xs">
            <span>{catMeta.emoji}</span>
            <span>{catMeta.label}</span>
          </span>

          {/* Badge de Estado */}
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold backdrop-blur-md shadow-xs ${
              event.status === 'Confirmado'
                ? 'bg-emerald-500/90 text-white'
                : event.status === 'Por confirmar'
                ? 'bg-amber-500/90 text-white'
                : event.status === 'Cancelado'
                ? 'bg-rose-500/90 text-white'
                : 'bg-slate-700/90 text-white'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span>{statusMeta.label}</span>
          </span>
        </div>
      </div>

      {/* Contenido de la tarjeta */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Fecha y Hora */}
          <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs font-semibold text-purple-700 mb-2">
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{formatFriendlyDate(event.date)}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-slate-500">
              <Clock className="w-3.5 h-3.5" />
              <span>{formatFriendlyTime(event.time)}</span>
            </span>
          </div>

          {/* Título */}
          <h3 className="text-lg font-black text-slate-900 leading-snug group-hover:text-purple-600 transition-colors mb-2">
            {event.title}
          </h3>

          {/* Ubicación */}
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 mb-3 line-clamp-1">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>{event.location}</span>
          </div>

          {/* Descripción corta */}
          <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed mb-4">
            "{event.description}"
          </p>
        </div>

        {/* Footer de la tarjeta: Botón Ver Plan */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-400 group-hover:text-slate-600 transition-colors">
            Random Plans
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-purple-700 group-hover:translate-x-0.5 transition-all">
            <span>Ver plan</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </div>
  )
}
