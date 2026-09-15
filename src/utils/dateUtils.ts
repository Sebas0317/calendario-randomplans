export const MONTH_NAMES = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
]

export const DAY_NAMES = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
export const FULL_DAY_NAMES = [
  'Lunes',
  'Martes',
  'Miércoles',
  'Jueves',
  'Viernes',
  'Sábado',
  'Domingo',
]

/**
 * Convierte "2026-09-18" en objeto Date local seguro (evitando desfase de zona horaria UTC)
 */
export function parseLocalDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split('-').map(Number)
  return new Date(year, month - 1, day)
}

/**
 * Convierte objeto Date a string "YYYY-MM-DD"
 */
export function formatToDateKey(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

/**
 * Formatea una fecha como "Viernes 19 de septiembre"
 */
export function formatFriendlyDate(dateStr: string): string {
  try {
    const date = parseLocalDate(dateStr)
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const targetDate = new Date(date)
    targetDate.setHours(0, 0, 0, 0)

    const diffTime = targetDate.getTime() - today.getTime()
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24))

    let prefix = ''
    if (diffDays === 0) prefix = 'Hoy, '
    else if (diffDays === 1) prefix = 'Mañana, '
    else if (diffDays === -1) prefix = 'Ayer, '

    const dayName = FULL_DAY_NAMES[(date.getDay() + 6) % 7]
    const dayNum = date.getDate()
    const monthName = MONTH_NAMES[date.getMonth()].toLowerCase()

    return `${prefix}${dayName} ${dayNum} de ${monthName}`
  } catch {
    return dateStr
  }
}

/**
 * Formatea una hora en formato 12h: "7:00 PM"
 */
export function formatFriendlyTime(timeStr: string): string {
  if (!timeStr) return ''
  // Si ya viene con AM/PM devolverla tal cual
  if (timeStr.toLowerCase().includes('am') || timeStr.toLowerCase().includes('pm')) {
    return timeStr
  }

  const parts = timeStr.split(':')
  if (parts.length < 2) return timeStr

  let hours = parseInt(parts[0], 10)
  const minutes = parts[1].padStart(2, '0')
  const period = hours >= 12 ? 'PM' : 'AM'

  hours = hours % 12
  if (hours === 0) hours = 12

  return `${hours}:${minutes} ${period}`
}

/**
 * Determina si una fecha está dentro de los próximos 7 días a partir de hoy
 */
export function isWithinNext7Days(dateStr: string): boolean {
  try {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const endOfRange = new Date(today)
    endOfRange.setDate(endOfRange.getDate() + 7)
    endOfRange.setHours(23, 59, 59, 999)

    const target = parseLocalDate(dateStr)
    target.setHours(12, 0, 0, 0)

    return target >= today && target <= endOfRange
  } catch {
    return false
  }
}

/**
 * Comprueba si la fecha es hoy
 */
export function isToday(dateStr: string): boolean {
  const today = new Date()
  return dateStr === formatToDateKey(today)
}

/**
 * Matriz de días para construir la cuadrícula de un mes (Lunes a Domingo)
 */
export interface CalendarCell {
  date: Date
  dateKey: string
  dayNumber: number
  isCurrentMonth: boolean
  isToday: boolean
}

export function generateMonthCalendar(year: number, monthIndex: number): CalendarCell[] {
  const firstDayOfMonth = new Date(year, monthIndex, 1)
  const lastDayOfMonth = new Date(year, monthIndex + 1, 0)
  const daysInMonth = lastDayOfMonth.getDate()

  // Día de la semana donde empieza el mes (0 = Domingo, 1 = Lunes, ...)
  // Queremos que la semana empiece en Lunes (0 = Lunes, 6 = Domingo)
  const startDayOfWeek = (firstDayOfMonth.getDay() + 6) % 7

  const cells: CalendarCell[] = []
  const todayKey = formatToDateKey(new Date())

  // Días del mes anterior para completar la primera semana
  const prevMonthLastDay = new Date(year, monthIndex, 0).getDate()
  for (let i = startDayOfWeek - 1; i >= 0; i--) {
    const prevDate = new Date(year, monthIndex - 1, prevMonthLastDay - i)
    const dateKey = formatToDateKey(prevDate)
    cells.push({
      date: prevDate,
      dateKey,
      dayNumber: prevDate.getDate(),
      isCurrentMonth: false,
      isToday: dateKey === todayKey,
    })
  }

  // Días del mes actual
  for (let day = 1; day <= daysInMonth; day++) {
    const currDate = new Date(year, monthIndex, day)
    const dateKey = formatToDateKey(currDate)
    cells.push({
      date: currDate,
      dateKey,
      dayNumber: day,
      isCurrentMonth: true,
      isToday: dateKey === todayKey,
    })
  }

  // Días del mes siguiente para completar la cuadrícula (múltiplo de 7)
  const remainingCells = (7 - (cells.length % 7)) % 7
  for (let day = 1; day <= remainingCells; day++) {
    const nextDate = new Date(year, monthIndex + 1, day)
    const dateKey = formatToDateKey(nextDate)
    cells.push({
      date: nextDate,
      dateKey,
      dayNumber: day,
      isCurrentMonth: false,
      isToday: dateKey === todayKey,
    })
  }

  return cells
}
