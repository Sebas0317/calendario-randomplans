import { describe, it, expect } from 'vitest'
import {
  parseLocalDate,
  formatToDateKey,
  formatFriendlyTime,
  isWithinNext7Days,
  isToday,
  generateMonthCalendar,
} from './dateUtils'

describe('dateUtils', () => {
  it('parses YYYY-MM-DD into a local Date without timezone shift', () => {
    const date = parseLocalDate('2026-09-18')
    expect(date.getFullYear()).toBe(2026)
    expect(date.getMonth()).toBe(8) // September (0-indexed)
    expect(date.getDate()).toBe(18)
  })

  it('formats a Date object to YYYY-MM-DD key with zero padding', () => {
    expect(formatToDateKey(new Date(2026, 0, 5))).toBe('2026-01-05')
    expect(formatToDateKey(new Date(2026, 11, 25))).toBe('2026-12-25')
  })

  it('formats 24h times into 12h AM/PM strings', () => {
    expect(formatFriendlyTime('00:30')).toBe('12:30 AM')
    expect(formatFriendlyTime('09:05')).toBe('9:05 AM')
    expect(formatFriendlyTime('12:00')).toBe('12:00 PM')
    expect(formatFriendlyTime('19:00')).toBe('7:00 PM')
    expect(formatFriendlyTime('8:30 PM')).toBe('8:30 PM')
    expect(formatFriendlyTime('')).toBe('')
  })

  it('correctly checks whether a date is today or within the next 7 days', () => {
    const today = new Date()
    const todayKey = formatToDateKey(today)
    expect(isToday(todayKey)).toBe(true)
    expect(isWithinNext7Days(todayKey)).toBe(true)

    const inThreeDays = new Date(today)
    inThreeDays.setDate(inThreeDays.getDate() + 3)
    expect(isWithinNext7Days(formatToDateKey(inThreeDays))).toBe(true)

    const inTwentyDays = new Date(today)
    inTwentyDays.setDate(inTwentyDays.getDate() + 20)
    expect(isWithinNext7Days(formatToDateKey(inTwentyDays))).toBe(false)
  })

  it('generates a complete Monday-to-Sunday month grid (multiple of 7)', () => {
    const cells = generateMonthCalendar(2026, 8) // September 2026
    expect(cells.length % 7).toBe(0)
    expect(cells.length).toBeGreaterThanOrEqual(28)

    const currentMonthCells = cells.filter((c) => c.isCurrentMonth)
    expect(currentMonthCells).toHaveLength(30)
    expect(currentMonthCells[0].dateKey).toBe('2026-09-01')
    expect(currentMonthCells[29].dateKey).toBe('2026-09-30')
  })
})
