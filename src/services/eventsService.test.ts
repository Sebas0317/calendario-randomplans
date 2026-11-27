import { describe, it, expect, beforeEach } from 'vitest'
import { eventsService } from './eventsService'

function createMockStorage(): Storage {
  let store: Record<string, string> = {}
  return {
    get length() {
      return Object.keys(store).length
    },
    clear() {
      store = {}
    },
    getItem(key: string) {
      return Object.prototype.hasOwnProperty.call(store, key) ? store[key] : null
    },
    key(index: number) {
      return Object.keys(store)[index] ?? null
    },
    removeItem(key: string) {
      delete store[key]
    },
    setItem(key: string, value: string) {
      store[key] = String(value)
    },
  }
}

describe('eventsService (local fallback mode)', () => {
  beforeEach(() => {
    Object.defineProperty(globalThis, 'localStorage', {
      value: createMockStorage(),
      configurable: true,
      writable: true,
    })
  })

  it('seeds initial events and sorts them chronologically', async () => {
    const events = await eventsService.getEvents()
    expect(events.length).toBeGreaterThan(0)
    for (let i = 1; i < events.length; i++) {
      const prev = `${events[i - 1].date} ${events[i - 1].time}`
      const curr = `${events[i].date} ${events[i].time}`
      expect(prev.localeCompare(curr)).toBeLessThanOrEqual(0)
    }
  })

  it('creates, updates, retrieves, and deletes an event', async () => {
    const created = await eventsService.createEvent({
      title: 'Tarde de Juegos de Mesa',
      description: 'Catan y Uno en Chapinero',
      date: '2026-12-10',
      time: '18:00',
      location: 'Chapinero, Bogotá',
      category: 'social',
      status: 'confirmado',
      image: '',
      link: '',
      extraInfo: 'Traer snacks',
    })

    expect(created.id).toMatch(/^plan-/)

    const fetched = await eventsService.getEventById(created.id)
    expect(fetched?.title).toBe('Tarde de Juegos de Mesa')

    const updated = await eventsService.updateEvent(created.id, { status: 'cancelado' })
    expect(updated.status).toBe('cancelado')

    const deleted = await eventsService.deleteEvent(created.id)
    expect(deleted).toBe(true)
    expect(await eventsService.getEventById(created.id)).toBeNull()
  })

  it('exports and imports events as JSON and rejects invalid payloads', async () => {
    const exported = await eventsService.exportEventsJSON()
    const parsed = JSON.parse(exported)
    expect(Array.isArray(parsed)).toBe(true)

    const imported = await eventsService.importEventsJSON(JSON.stringify([parsed[0]]))
    expect(imported).toHaveLength(1)
    expect((await eventsService.getEvents())).toHaveLength(1)

    await expect(eventsService.importEventsJSON('{"not":"an-array"}')).rejects.toThrow()
  })
})
