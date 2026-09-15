import type { PlanEvent } from '../types'
import { INITIAL_EVENTS } from '../data/initialEvents'
import { supabase, isSupabaseConfigured } from './supabaseClient'

const STORAGE_KEY = 'random_plans_events_v3'

/**
 * ============================================================================
 * SERVICIO DE DATOS DESACOPLADO (Repository Pattern)
 * ============================================================================
 * Soporta modo dual:
 * 1. Supabase en vivo (si VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY están configuradas).
 *    Permite que cualquier cambio hecho en /admin se sincronice en TODOS los celulares.
 * 2. LocalStorage + initialEvents (fallback automático para modo local o sin credenciales).
 * ============================================================================
 */

const EVENT_CHANGE_EVENT = 'random_plans_events_changed'

function dispatchEventsChanged() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(EVENT_CHANGE_EVENT))
  }
}

class EventsService {
  /**
   * Indica si la app está conectada a la base de datos en la nube (Supabase)
   */
  isCloudConnected(): boolean {
    return isSupabaseConfigured && supabase !== null
  }

  private getLocalEvents(): PlanEvent[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (!stored) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_EVENTS))
        return INITIAL_EVENTS
      }
      return JSON.parse(stored) as PlanEvent[]
    } catch (e) {
      console.error('Error al leer de localStorage, usando datos semilla:', e)
      return INITIAL_EVENTS
    }
  }

  private saveLocalEvents(events: PlanEvent[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(events))
      dispatchEventsChanged()
    } catch (e) {
      console.error('Error al guardar en localStorage:', e)
    }
  }

  /**
   * Obtiene todos los eventos ordenados cronológicamente
   */
  async getEvents(): Promise<PlanEvent[]> {
    // Si Supabase está configurado, intentar traer desde la nube
    if (this.isCloudConnected()) {
      try {
        const { data, error } = await supabase!
          .from('events')
          .select('*')
          .order('date', { ascending: true })

        if (!error && data && data.length > 0) {
          return data as PlanEvent[]
        }

        // Si la tabla de Supabase está vacía, sembrarla con los eventos iniciales
        if (!error && data && data.length === 0) {
          await supabase!.from('events').insert(INITIAL_EVENTS)
          return INITIAL_EVENTS
        }
      } catch (err) {
        console.warn('Fallo al conectar a Supabase, usando respaldo local:', err)
      }
    }

    // Fallback a localStorage
    const events = this.getLocalEvents()
    return [...events].sort((a, b) => {
      const dateDiff = a.date.localeCompare(b.date)
      if (dateDiff !== 0) return dateDiff
      return a.time.localeCompare(b.time)
    })
  }

  /**
   * Obtiene un evento específico por su ID
   */
  async getEventById(id: string): Promise<PlanEvent | null> {
    if (this.isCloudConnected()) {
      try {
        const { data, error } = await supabase!
          .from('events')
          .select('*')
          .eq('id', id)
          .single()

        if (!error && data) return data as PlanEvent
      } catch {
        // Fallback a local
      }
    }

    const events = this.getLocalEvents()
    return events.find((e) => e.id === id) || null
  }

  /**
   * Crea un nuevo evento
   */
  async createEvent(
    eventData: Omit<PlanEvent, 'id' | 'createdAt' | 'updatedAt'>
  ): Promise<PlanEvent> {
    const newEvent: PlanEvent = {
      ...eventData,
      id: `plan-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    if (this.isCloudConnected()) {
      try {
        const { data, error } = await supabase!
          .from('events')
          .insert([newEvent])
          .select()
          .single()

        if (!error && data) {
          dispatchEventsChanged()
          return data as PlanEvent
        }
      } catch (err) {
        console.error('Error creando en Supabase:', err)
      }
    }

    // Modo local
    const events = this.getLocalEvents()
    const updated = [newEvent, ...events]
    this.saveLocalEvents(updated)
    return newEvent
  }

  /**
   * Actualiza un evento existente (ej. cambiar fecha, hora, estado)
   */
  async updateEvent(id: string, updates: Partial<PlanEvent>): Promise<PlanEvent> {
    const updatedAt = new Date().toISOString()
    const updatedPayload = { ...updates, updatedAt }

    if (this.isCloudConnected()) {
      try {
        const { data, error } = await supabase!
          .from('events')
          .update(updatedPayload)
          .eq('id', id)
          .select()
          .single()

        if (!error && data) {
          dispatchEventsChanged()
          return data as PlanEvent
        }
      } catch (err) {
        console.error('Error actualizando en Supabase:', err)
      }
    }

    // Modo local
    const events = this.getLocalEvents()
    const index = events.findIndex((e) => e.id === id)
    if (index === -1) {
      throw new Error(`Evento con id ${id} no encontrado`)
    }

    const updatedEvent: PlanEvent = {
      ...events[index],
      ...updatedPayload,
    }

    events[index] = updatedEvent
    this.saveLocalEvents(events)
    return updatedEvent
  }

  /**
   * Elimina un evento por ID
   */
  async deleteEvent(id: string): Promise<boolean> {
    if (this.isCloudConnected()) {
      try {
        const { error } = await supabase!.from('events').delete().eq('id', id)
        if (!error) {
          dispatchEventsChanged()
          return true
        }
      } catch (err) {
        console.error('Error eliminando en Supabase:', err)
      }
    }

    const events = this.getLocalEvents()
    const filtered = events.filter((e) => e.id !== id)
    this.saveLocalEvents(filtered)
    return true
  }

  /**
   * Restaura los eventos de ejemplo predeterminados
   */
  async resetToDefaults(): Promise<PlanEvent[]> {
    if (this.isCloudConnected()) {
      try {
        await supabase!.from('events').delete().neq('id', 'null')
        await supabase!.from('events').insert(INITIAL_EVENTS)
        dispatchEventsChanged()
        return INITIAL_EVENTS
      } catch (err) {
        console.error('Error restableciendo en Supabase:', err)
      }
    }

    this.saveLocalEvents(INITIAL_EVENTS)
    return INITIAL_EVENTS
  }

  /**
   * Exporta los datos como JSON string para backup
   */
  async exportEventsJSON(): Promise<string> {
    const events = await this.getEvents()
    return JSON.stringify(events, null, 2)
  }

  /**
   * Importa eventos desde JSON string
   */
  async importEventsJSON(jsonStr: string): Promise<PlanEvent[]> {
    const parsed = JSON.parse(jsonStr)
    if (!Array.isArray(parsed)) {
      throw new Error('El formato debe ser un array de eventos')
    }

    if (this.isCloudConnected()) {
      try {
        await supabase!.from('events').delete().neq('id', 'null')
        await supabase!.from('events').insert(parsed)
      } catch (err) {
        console.error('Error importando a Supabase:', err)
      }
    }

    this.saveLocalEvents(parsed)
    return parsed
  }

  /**
   * Suscribe a cambios en los eventos (reactividad en tiempo real)
   */
  subscribe(callback: () => void): () => void {
    const listener = () => callback()
    window.addEventListener(EVENT_CHANGE_EVENT, listener)
    window.addEventListener('storage', listener)

    // Si Supabase está disponible, suscribirse a cambios en tiempo real
    let channel: any = null
    if (this.isCloudConnected()) {
      try {
        channel = supabase!
          .channel('public:events')
          .on(
            'postgres_changes',
            { event: '*', schema: 'public', table: 'events' },
            () => {
              callback()
            }
          )
          .subscribe()
      } catch {
        // Ignorar si realtime no está habilitado
      }
    }

    return () => {
      window.removeEventListener(EVENT_CHANGE_EVENT, listener)
      window.removeEventListener('storage', listener)
      if (channel) {
        supabase!.removeChannel(channel)
      }
    }
  }
}

export const eventsService = new EventsService()
