import React, { useState, useMemo } from 'react'
import { ArrowDown, MessageCircle, Calendar as CalendarIcon } from 'lucide-react'
import { useEvents } from '../hooks/useEvents'
import { QuickStats } from '../components/QuickStats'
import { CategoryFilter } from '../components/CategoryFilter'
import { Calendar } from '../components/Calendar'
import { UpcomingEvents } from '../components/UpcomingEvents'
import { NewHereSection } from '../components/NewHereSection'
import { EventModal } from '../components/EventModal'
import { EmptyState } from '../components/EmptyState'
import type { PlanEvent, EventCategory } from '../types'
import { COMMUNITY_CONFIG } from '../constants/categories'
import { isWithinNext7Days } from '../utils/dateUtils'

export const HomePage: React.FC = () => {
  const { events, loading } = useEvents()

  // Filtros
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | 'Todas'>('Todas')
  const [onlyNext7Days, setOnlyNext7Days] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  // Modal de detalle de evento
  const [selectedEvent, setSelectedEvent] = useState<PlanEvent | null>(null)

  // Aplicación de filtros
  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      // Filtro por categoría
      if (selectedCategory !== 'Todas' && event.category !== selectedCategory) {
        return false
      }

      // Filtro de próximos 7 días
      if (onlyNext7Days && !isWithinNext7Days(event.date)) {
        return false
      }

      // Filtro por búsqueda
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase()
        const inTitle = event.title.toLowerCase().includes(q)
        const inLoc = event.location.toLowerCase().includes(q)
        const inDesc = event.description.toLowerCase().includes(q)
        if (!inTitle && !inLoc && !inDesc) {
          return false
        }
      }

      return true
    })
  }, [events, selectedCategory, onlyNext7Days, searchQuery])

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {/* Hero Section */}
      <section className="text-center py-6 sm:py-10 relative">
        {/* Glow decorativo de fondo */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 sm:w-96 h-48 bg-purple-400/10 rounded-full blur-3xl pointer-events-none" />

        {/* Badge Superior */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold bg-purple-50 text-purple-800 border border-purple-200/80 mb-4 shadow-2xs">
          <span>🎲</span>
          <span>{COMMUNITY_CONFIG.slogan}</span>
          <span className="text-purple-300">•</span>
          <span className="text-purple-600 font-semibold">+18 Bogotá</span>
        </div>

        {/* Título Principal */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight sm:leading-none max-w-3xl mx-auto mb-4">
          Planes reales para gente real en{' '}
          <span className="bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600 bg-clip-text text-transparent">
            Bogotá
          </span>
        </h1>

        {/* Subtítulo / Propuesta de valor en menos de 10 segundos */}
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed mb-6 font-medium">
          Conoce gente nueva, sal de la rutina y súmate a actividades espontáneas.
          Revisa el calendario y únete con un solo clic.
        </p>

        {/* Botones de acción del Hero */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="#calendario"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-black text-white bg-slate-900 hover:bg-slate-800 shadow-md shadow-slate-900/15 active:scale-95 transition-all"
          >
            <CalendarIcon className="w-4 h-4 text-purple-400" />
            <span>Ver el Calendario</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>

          <a
            href={COMMUNITY_CONFIG.whatsappGroupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-black text-emerald-800 bg-emerald-100 hover:bg-emerald-200 active:scale-95 transition-all"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600 fill-emerald-600/20" />
            <span>Únete al parche</span>
          </a>
        </div>
      </section>

      {/* Resumen rápido de actividades */}
      <QuickStats events={events} />

      {/* Sección ¿Nuevo por aquí? */}
      <NewHereSection />

      {/* Barra de Filtros interactiva */}
      <div id="calendario" className="pt-4 scroll-mt-20">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span className="text-xl">📅</span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Calendario de Actividades
            </h2>
          </div>
          <span className="text-xs font-bold text-slate-500">
            {filteredEvents.length} {filteredEvents.length === 1 ? 'plan' : 'planes'}
          </span>
        </div>

        <CategoryFilter
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onlyNext7Days={onlyNext7Days}
          onToggleNext7Days={setOnlyNext7Days}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          totalCount={events.length}
        />
      </div>

      {/* Calendario Mensual y Agenda */}
      {loading ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 my-6 animate-pulse">
          <div className="w-10 h-10 bg-purple-100 rounded-full mx-auto mb-3" />
          <p className="text-sm font-bold text-slate-500">Cargando planes de Bogotá...</p>
        </div>
      ) : filteredEvents.length === 0 ? (
        <EmptyState
          onReset={() => {
            setSelectedCategory('Todas')
            setOnlyNext7Days(false)
            setSearchQuery('')
          }}
        />
      ) : (
        <Calendar
          events={filteredEvents}
          onSelectEvent={(ev) => setSelectedEvent(ev)}
        />
      )}

      {/* Sección Próximos Planes (Tarjetas) */}
      <UpcomingEvents
        events={filteredEvents}
        onSelectEvent={(ev) => setSelectedEvent(ev)}
        onResetFilters={() => {
          setSelectedCategory('Todas')
          setOnlyNext7Days(false)
          setSearchQuery('')
        }}
      />

      {/* Modal de Detalle de Evento */}
      <EventModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </main>
  )
}
