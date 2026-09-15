import React from 'react'
import type { CalendarCell } from '../utils/dateUtils'
import type { PlanEvent } from '../types'
import { CATEGORIES_META, STATUS_META } from '../constants/categories'
import { formatFriendlyTime } from '../utils/dateUtils'

interface CalendarDayProps {
  cell: CalendarCell
  events: PlanEvent[]
  isSelected: boolean
  onSelectDay: (cell: CalendarCell) => void
  onSelectEvent: (event: PlanEvent) => void
}

export const CalendarDay: React.FC<CalendarDayProps> = ({
  cell,
  events,
  isSelected,
  onSelectDay,
  onSelectEvent,
}) => {
  const hasEvents = events.length > 0

  return (
    <div
      onClick={() => onSelectDay(cell)}
      className={`min-h-[85px] sm:min-h-[110px] p-1.5 sm:p-2 border-b border-r border-slate-200/80 flex flex-col justify-between transition-colors cursor-pointer ${
        !cell.isCurrentMonth
          ? 'bg-slate-50/60 text-slate-400'
          : isSelected
          ? 'bg-purple-50/60 ring-2 ring-purple-500/40 ring-inset'
          : 'bg-white hover:bg-slate-50/80 text-slate-800'
      }`}
    >
      {/* Cabecera del día */}
      <div className="flex items-center justify-between">
        <span
          className={`text-xs sm:text-sm font-bold w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center transition-all ${
            cell.isToday
              ? 'bg-purple-600 text-white shadow-xs font-black'
              : isSelected
              ? 'bg-purple-200 text-purple-900 font-extrabold'
              : cell.isCurrentMonth
              ? 'text-slate-800'
              : 'text-slate-400'
          }`}
        >
          {cell.dayNumber}
        </span>

        {/* Indicador de cantidad en móvil */}
        {hasEvents && (
          <span className="md:hidden flex items-center gap-1">
            {events.slice(0, 3).map((e) => {
              const cat = CATEGORIES_META[e.category] || CATEGORIES_META['Otros']
              return (
                <span
                  key={e.id}
                  className="w-1.5 h-1.5 rounded-full bg-purple-600"
                  title={cat.label}
                />
              )
            })}
            {events.length > 3 && (
              <span className="text-[10px] font-bold text-slate-500">+{events.length - 3}</span>
            )}
          </span>
        )}
      </div>

      {/* Lista de eventos del día (Desktop & Tablets) */}
      <div className="hidden md:flex flex-col gap-1 mt-1.5 overflow-hidden">
        {events.slice(0, 2).map((event) => {
          const cat = CATEGORIES_META[event.category] || CATEGORIES_META['Otros']
          const status = STATUS_META[event.status]

          return (
            <button
              key={event.id}
              onClick={(e) => {
                e.stopPropagation()
                onSelectEvent(event)
              }}
              title={`${event.title} - ${cat.label} (${status.label})`}
              className={`w-full text-left px-2 py-1 rounded-lg text-[11px] font-medium border truncate transition-transform hover:scale-[1.02] active:scale-95 shadow-2xs flex items-center gap-1.5 ${cat.color}`}
            >
              <span className="shrink-0">{cat.emoji}</span>
              <span className="truncate font-semibold">{event.title}</span>
              <span className="ml-auto text-[10px] opacity-75 shrink-0">
                {formatFriendlyTime(event.time)}
              </span>
            </button>
          )
        })}

        {events.length > 2 && (
          <div className="text-[10px] font-bold text-purple-700 hover:text-purple-900 pl-1">
            +{events.length - 2} planes más
          </div>
        )}
      </div>
    </div>
  )
}
