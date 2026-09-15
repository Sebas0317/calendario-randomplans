import React from 'react'
import { Calendar as CalendarIcon, Zap, CheckCircle2 } from 'lucide-react'
import type { PlanEvent } from '../types'
import { isWithinNext7Days, parseLocalDate, formatToDateKey } from '../utils/dateUtils'

interface QuickStatsProps {
  events: PlanEvent[]
}

export const QuickStats: React.FC<QuickStatsProps> = ({ events }) => {
  const todayKey = formatToDateKey(new Date())

  // Planes que aún no han pasado
  const upcomingEvents = events.filter(
    (e) => e.date >= todayKey && e.status !== 'Cancelado' && e.status !== 'Finalizado'
  )

  // Planes dentro de los próximos 7 días
  const thisWeekEvents = events.filter(
    (e) => isWithinNext7Days(e.date) && e.status !== 'Cancelado' && e.status !== 'Finalizado'
  )

  // Planes de este mes
  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()
  const thisMonthEvents = events.filter((e) => {
    const d = parseLocalDate(e.date)
    return (
      d.getMonth() === currentMonth &&
      d.getFullYear() === currentYear &&
      e.status !== 'Cancelado'
    )
  })

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 my-6">
      {/* Stat 1: Próximos planes */}
      <div className="bg-gradient-to-br from-purple-50 to-indigo-50/50 border border-purple-100 rounded-2xl p-4 flex items-center gap-3.5 shadow-xs">
        <div className="w-12 h-12 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0 shadow-sm shadow-purple-500/20">
          <CalendarIcon className="w-6 h-6" />
        </div>
        <div>
          <div className="text-2xl font-black text-slate-900 tracking-tight">
            {upcomingEvents.length}
          </div>
          <div className="text-xs font-semibold text-purple-900/80">
            Próximos planes activos
          </div>
        </div>
      </div>

      {/* Stat 2: Esta semana */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50/50 border border-amber-100 rounded-2xl p-4 flex items-center gap-3.5 shadow-xs">
        <div className="w-12 h-12 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-sm shadow-amber-500/20">
          <Zap className="w-6 h-6" />
        </div>
        <div>
          <div className="text-2xl font-black text-slate-900 tracking-tight">
            {thisWeekEvents.length}
          </div>
          <div className="text-xs font-semibold text-amber-900/80">
            Planes de esta semana
          </div>
        </div>
      </div>

      {/* Stat 3: Total mes */}
      <div className="bg-gradient-to-br from-emerald-50 to-teal-50/50 border border-emerald-100 rounded-2xl p-4 flex items-center gap-3.5 shadow-xs">
        <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm shadow-emerald-500/20">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div>
          <div className="text-2xl font-black text-slate-900 tracking-tight">
            {thisMonthEvents.length}
          </div>
          <div className="text-xs font-semibold text-emerald-900/80">
            Actividades este mes
          </div>
        </div>
      </div>
    </div>
  )
}
