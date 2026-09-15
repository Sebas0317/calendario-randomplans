import React, { useState } from 'react'
import { Sparkles, Camera, ArrowRight, Calendar } from 'lucide-react'
import type { PlanEvent } from '../types'
import { EventCard } from './EventCard'
import { formatToDateKey, formatFriendlyDate } from '../utils/dateUtils'
import { CATEGORIES_META } from '../constants/categories'

interface UpcomingEventsProps {
  events: PlanEvent[]
  onSelectEvent: (event: PlanEvent) => void
  onResetFilters?: () => void
}

export const UpcomingEvents: React.FC<UpcomingEventsProps> = ({
  events,
  onSelectEvent,
  onResetFilters,
}) => {
  const [showAllPast, setShowAllPast] = useState(false)
  const todayKey = formatToDateKey(new Date())

  // 1. Planes estrictamente futuros (a partir de hoy) que no están cancelados ni finalizados
  const upcomingEvents = events
    .filter(
      (e) =>
        e.date >= todayKey &&
        e.status !== 'Cancelado' &&
        e.status !== 'Finalizado'
    )
    .sort((a, b) => {
      const dateDiff = a.date.localeCompare(b.date)
      if (dateDiff !== 0) return dateDiff
      return a.time.localeCompare(b.time)
    })

  // 2. Planes pasados / finalizados (historial con fotos)
  const pastEvents = events
    .filter((e) => e.status === 'Finalizado' || e.date < todayKey)
    .sort((a, b) => {
      const dateDiff = b.date.localeCompare(a.date) // Los más recientes primero
      if (dateDiff !== 0) return dateDiff
      return b.time.localeCompare(a.time)
    })

  const visiblePastEvents = showAllPast ? pastEvents : pastEvents.slice(0, 4)

  return (
    <div className="my-10 space-y-12">
      {/* SECCIÓN 1: PRÓXIMOS PLANES ACTIVOS */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Planes activos a partir de hoy (14 de sept)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Próximos planes en Bogotá 🎲
            </h2>
          </div>

          <span className="text-xs font-bold text-slate-500 self-start sm:self-auto">
            {upcomingEvents.length} {upcomingEvents.length === 1 ? 'plan programado' : 'planes programados'}
          </span>
        </div>

        {upcomingEvents.length === 0 ? (
          <div className="p-8 text-center bg-white rounded-3xl border border-dashed border-slate-300">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mx-auto text-2xl mb-2">
              🎲
            </div>
            <h3 className="text-base font-bold text-slate-800">
              No hay más planes programados por ahora
            </h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              Pronto anunciaremos nuevas salidas en nuestro grupo de WhatsApp.
            </p>
            {onResetFilters && (
              <button
                onClick={onResetFilters}
                className="mt-4 px-4 py-2 text-xs font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-xl"
              >
                Restablecer filtros
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} onSelect={onSelectEvent} />
            ))}
          </div>
        )}
      </section>

      {/* SECCIÓN 2: SALIDAS ANTERIORES & FOTOS DE LA COMUNIDAD */}
      {pastEvents.length > 0 && (
        <section className="pt-8 border-t border-slate-200/80">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-800 bg-purple-50 px-3 py-1 rounded-full border border-purple-200 mb-2">
                <Camera className="w-3.5 h-3.5 text-purple-600" />
                <span>Galería & Recuerdos</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                <span>Salidas anteriores de la comunidad 📸</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Así se vivieron nuestras salidas recientes en Bogotá. ¡Únete para no perderte las siguientes!
              </p>
            </div>

            {pastEvents.length > 4 && (
              <button
                onClick={() => setShowAllPast(!showAllPast)}
                className="inline-flex items-center gap-1 text-xs font-bold text-purple-700 hover:text-purple-900 transition-colors self-start sm:self-auto"
              >
                <span>{showAllPast ? 'Ver menos' : `Ver todas (${pastEvents.length})`}</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {visiblePastEvents.map((event) => {
              const catMeta = CATEGORIES_META[event.category] || CATEGORIES_META['Otros']

              return (
                <div
                  key={event.id}
                  onClick={() => onSelectEvent(event)}
                  className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-2xs hover:shadow-md hover:border-purple-300 transition-all cursor-pointer flex flex-col"
                >
                  {/* Foto de la salida */}
                  <div className="relative h-36 bg-slate-100 overflow-hidden">
                    {event.image ? (
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-slate-100 text-3xl">
                        {catMeta.emoji}
                      </div>
                    )}

                    <div className="absolute top-2 left-2 flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-black/60 text-white backdrop-blur-xs">
                        ⚪ Ya se realizó
                      </span>
                      {event.images && event.images.length > 1 && (
                        <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-purple-600/90 text-white backdrop-blur-xs flex items-center gap-1 shadow-xs">
                          <Camera className="w-3 h-3" />
                          <span>{event.images.length} fotos</span>
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-2 right-2">
                      <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-white/90 text-slate-800 shadow-2xs">
                        {catMeta.emoji} {catMeta.label}
                      </span>
                    </div>
                  </div>

                  {/* Detalles */}
                  <div className="p-3.5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[11px] font-bold text-slate-500 flex items-center gap-1 mb-1">
                        <Calendar className="w-3 h-3 text-purple-600" />
                        <span>{formatFriendlyDate(event.date)}</span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 line-clamp-1 group-hover:text-purple-600 transition-colors">
                        {event.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 line-clamp-2 mt-1">
                        {event.description}
                      </p>
                    </div>

                    <div className="pt-2 mt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-purple-700">
                      <span>
                        {event.images && event.images.length > 1
                          ? `Ver las ${event.images.length} fotos`
                          : 'Ver fotos y recuerdos'}
                      </span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
