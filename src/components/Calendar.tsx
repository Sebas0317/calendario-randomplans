import React, { useState, useMemo } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  List,
  MapPin,
  Clock,
} from 'lucide-react'
import type { PlanEvent } from '../types'
import {
  generateMonthCalendar,
  MONTH_NAMES,
  DAY_NAMES,
  formatToDateKey,
  formatFriendlyDate,
  formatFriendlyTime,
} from '../utils/dateUtils'
import { CalendarDay } from './CalendarDay'
import { CATEGORIES_META, STATUS_META } from '../constants/categories'

interface CalendarProps {
  events: PlanEvent[]
  onSelectEvent: (event: PlanEvent) => void
}

export const Calendar: React.FC<CalendarProps> = ({ events, onSelectEvent }) => {
  // Inicializar en la fecha actual (o septiembre 2026)
  const today = useMemo(() => new Date(), [])
  const [currentDate, setCurrentDate] = useState<Date>(today)
  const [selectedDateKey, setSelectedDateKey] = useState<string>(formatToDateKey(today))
  const [viewMode, setViewMode] = useState<'month' | 'agenda'>('month')

  const currentYear = currentDate.getFullYear()
  const currentMonthIndex = currentDate.getMonth()

  // Generar celdas del mes
  const calendarCells = useMemo(() => {
    return generateMonthCalendar(currentYear, currentMonthIndex)
  }, [currentYear, currentMonthIndex])

  // Agrupar eventos por dateKey ("YYYY-MM-DD")
  const eventsByDate = useMemo(() => {
    const map: Record<string, PlanEvent[]> = {}
    events.forEach((event) => {
      if (!map[event.date]) {
        map[event.date] = []
      }
      map[event.date].push(event)
    })
    return map
  }, [events])

  // Eventos del día seleccionado
  const selectedDayEvents = eventsByDate[selectedDateKey] || []

  // Navegación de mes
  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonthIndex - 1, 1))
  }

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentYear, currentMonthIndex + 1, 1))
  }

  const handleGoToday = () => {
    const now = new Date()
    setCurrentDate(now)
    setSelectedDateKey(formatToDateKey(now))
  }

  // Eventos de todo este mes (para la vista Agenda)
  const currentMonthEvents = useMemo(() => {
    return events.filter((e) => {
      const parts = e.date.split('-').map(Number)
      return parts[0] === currentYear && parts[1] - 1 === currentMonthIndex
    })
  }, [events, currentYear, currentMonthIndex])

  return (
    <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs overflow-hidden my-6">
      {/* Barra de control del Calendario */}
      <div className="p-4 sm:p-6 border-b border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Mes, Año y Controles de navegación */}
        <div className="flex items-center justify-between sm:justify-start gap-2 sm:gap-4">
          <div className="flex items-center gap-1.5">
            <button
              onClick={handlePrevMonth}
              className="w-9 h-9 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 flex items-center justify-center transition-colors active:scale-95"
              title="Mes anterior"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={handleNextMonth}
              className="w-9 h-9 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 flex items-center justify-center transition-colors active:scale-95"
              title="Mes siguiente"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Título de mes y año */}
          <h3 className="text-lg sm:text-xl font-black text-slate-900 capitalize tracking-tight flex items-center gap-2">
            <span>{MONTH_NAMES[currentMonthIndex]}</span>
            <span className="text-purple-600">{currentYear}</span>
          </h3>

          {/* Botón Volver a Hoy */}
          <button
            onClick={handleGoToday}
            className="px-3 py-1.5 rounded-xl border border-purple-200 text-purple-700 bg-purple-50/70 hover:bg-purple-100 text-xs font-bold transition-colors active:scale-95"
          >
            Hoy
          </button>
        </div>

        {/* Selector de vista: Mes / Agenda */}
        <div className="flex items-center justify-end gap-1 p-1 bg-slate-100 rounded-2xl self-end sm:self-auto">
          <button
            onClick={() => setViewMode('month')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              viewMode === 'month'
                ? 'bg-white text-purple-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <CalendarIcon className="w-3.5 h-3.5" />
            <span>Mes</span>
          </button>

          <button
            onClick={() => setViewMode('agenda')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              viewMode === 'agenda'
                ? 'bg-white text-purple-700 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            <span>Agenda ({currentMonthEvents.length})</span>
          </button>
        </div>
      </div>

      {/* Contenido según la vista */}
      {viewMode === 'month' ? (
        <div>
          {/* Cabecera de días de la semana */}
          <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50/80 text-center text-xs font-bold text-slate-600 py-2.5">
            {DAY_NAMES.map((day, idx) => (
              <div
                key={day}
                className={idx >= 5 ? 'text-purple-600 font-extrabold' : ''}
              >
                <span className="hidden sm:inline">{day}</span>
                <span className="sm:hidden">{day.slice(0, 1)}</span>
              </div>
            ))}
          </div>

          {/* Cuadrícula del mes */}
          <div className="grid grid-cols-7 border-l border-t border-slate-200">
            {calendarCells.map((cell) => (
              <CalendarDay
                key={cell.dateKey}
                cell={cell}
                events={eventsByDate[cell.dateKey] || []}
                isSelected={cell.dateKey === selectedDateKey}
                onSelectDay={(c) => setSelectedDateKey(c.dateKey)}
                onSelectEvent={onSelectEvent}
              />
            ))}
          </div>

          {/* Sección inferior para Móviles: Planes del día seleccionado */}
          <div className="md:hidden p-4 bg-slate-50 border-t border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <div className="text-xs font-black text-slate-700 uppercase tracking-wider">
                {formatFriendlyDate(selectedDateKey)}
              </div>
              <span className="text-[11px] font-bold text-purple-700 bg-purple-100 px-2 py-0.5 rounded-full">
                {selectedDayEvents.length} {selectedDayEvents.length === 1 ? 'plan' : 'planes'}
              </span>
            </div>

            {selectedDayEvents.length === 0 ? (
              <p className="text-xs text-slate-500 py-2">
                No hay planes programados para este día. Toca otro día con punto morado.
              </p>
            ) : (
              <div className="space-y-2">
                {selectedDayEvents.map((event) => {
                  const cat = CATEGORIES_META[event.category] || CATEGORIES_META['Otros']
                  const status = STATUS_META[event.status]

                  return (
                    <div
                      key={event.id}
                      onClick={() => onSelectEvent(event)}
                      className="p-3 bg-white rounded-2xl border border-slate-200 shadow-2xs flex items-center justify-between gap-3 active:scale-98 transition-transform cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="text-2xl shrink-0">{cat.emoji}</span>
                        <div className="min-w-0">
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                            {event.title}
                          </h4>
                          <div className="flex items-center gap-2 text-[11px] text-slate-500">
                            <span className="font-semibold text-purple-700">
                              {formatFriendlyTime(event.time)}
                            </span>
                            <span>•</span>
                            <span className="truncate">{event.location}</span>
                          </div>
                        </div>
                      </div>

                      <span
                        className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${status.badgeClass}`}
                      >
                        {status.label}
                      </span>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* Vista Agenda: Lista cronológica de planes del mes */
        <div className="p-4 sm:p-6 divide-y divide-slate-100">
          {currentMonthEvents.length === 0 ? (
            <div className="text-center py-10 text-slate-500">
              <p className="text-sm">No hay eventos en este mes.</p>
            </div>
          ) : (
            currentMonthEvents.map((event) => {
              const cat = CATEGORIES_META[event.category] || CATEGORIES_META['Otros']
              const status = STATUS_META[event.status]

              return (
                <div
                  key={event.id}
                  onClick={() => onSelectEvent(event)}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 p-2.5 rounded-2xl transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-2xl bg-purple-100/80 text-purple-700 flex items-center justify-center text-xl shrink-0 shadow-2xs">
                      {cat.emoji}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-purple-700">
                          {formatFriendlyDate(event.date)}
                        </span>
                        <span className="text-slate-300">•</span>
                        <span className="text-xs font-semibold text-slate-500 inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {formatFriendlyTime(event.time)}
                        </span>
                      </div>
                      <h4 className="text-sm sm:text-base font-extrabold text-slate-900 truncate">
                        {event.title}
                      </h4>
                      <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{event.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0">
                    <span
                      className={`text-xs font-extrabold px-2.5 py-1 rounded-xl ${status.badgeClass}`}
                    >
                      {status.iconEmoji} {status.label}
                    </span>
                    <button className="text-xs font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-xl transition-colors">
                      Ver plan →
                    </button>
                  </div>
                </div>
              )
            })
          )}
        </div>
      )}
    </div>
  )
}
