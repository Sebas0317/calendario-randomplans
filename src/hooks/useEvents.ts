import { useState, useEffect, useCallback } from 'react'
import type { PlanEvent } from '../types'
import { eventsService } from '../services/eventsService'

export function useEvents() {
  const [events, setEvents] = useState<PlanEvent[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  const loadEvents = useCallback(async () => {
    try {
      setLoading(true)
      const data = await eventsService.getEvents()
      setEvents(data)
      setError(null)
    } catch (err) {
      console.error(err)
      setError('Error al cargar los planes')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let isMounted = true
    const init = async () => {
      try {
        const data = await eventsService.getEvents()
        if (isMounted) {
          setEvents(data)
          setError(null)
          setLoading(false)
        }
      } catch (err) {
        console.error(err)
        if (isMounted) {
          setError('Error al cargar los planes')
          setLoading(false)
        }
      }
    }

    void init()
    const unsubscribe = eventsService.subscribe(() => {
      void init()
    })
    return () => {
      isMounted = false
      unsubscribe()
    }
  }, [])

  const createEvent = async (
    eventData: Omit<PlanEvent, 'id' | 'createdAt' | 'updatedAt'>
  ) => {
    const created = await eventsService.createEvent(eventData)
    await loadEvents()
    return created
  }

  const updateEvent = async (id: string, updates: Partial<PlanEvent>) => {
    const updated = await eventsService.updateEvent(id, updates)
    await loadEvents()
    return updated
  }

  const deleteEvent = async (id: string) => {
    const deleted = await eventsService.deleteEvent(id)
    await loadEvents()
    return deleted
  }

  const resetToDefaults = async () => {
    const defaults = await eventsService.resetToDefaults()
    await loadEvents()
    return defaults
  }

  return {
    events,
    loading,
    error,
    refresh: loadEvents,
    createEvent,
    updateEvent,
    deleteEvent,
    resetToDefaults,
  }
}
