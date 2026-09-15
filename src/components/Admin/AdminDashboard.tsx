import React, { useState } from 'react'
import {
  Plus,
  Search,
  RotateCcw,
  Download,
  Upload,
  Edit2,
  Trash2,
  Eye,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Shield,
  ArrowLeft,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import type { PlanEvent, EventStatus, EventCategory } from '../../types'
import { ALL_CATEGORIES, ALL_STATUSES, CATEGORIES_META, STATUS_META } from '../../constants/categories'
import { EventForm } from './EventForm'
import { EventModal } from '../EventModal'
import { formatFriendlyDate, formatFriendlyTime } from '../../utils/dateUtils'
import { eventsService } from '../../services/eventsService'

interface AdminDashboardProps {
  events: PlanEvent[]
  onCreateEvent: (data: Omit<PlanEvent, 'id' | 'createdAt' | 'updatedAt'>) => Promise<PlanEvent>
  onUpdateEvent: (id: string, updates: Partial<PlanEvent>) => Promise<PlanEvent>
  onDeleteEvent: (id: string) => Promise<boolean>
  onResetDefaults: () => Promise<PlanEvent[]>
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  events,
  onCreateEvent,
  onUpdateEvent,
  onDeleteEvent,
  onResetDefaults,
}) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<EventCategory | 'Todas'>('Todas')
  const [selectedStatus, setSelectedStatus] = useState<EventStatus | 'Todos'>('Todos')

  // Modales
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingEvent, setEditingEvent] = useState<PlanEvent | null>(null)
  const [previewEvent, setPreviewEvent] = useState<PlanEvent | null>(null)
  const [deleteCandidate, setDeleteCandidate] = useState<PlanEvent | null>(null)

  // Notificación tipo toast
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3500)
  }

  // Filtrado de eventos en la tabla
  const filteredEvents = events.filter((e) => {
    const matchesSearch =
      e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      e.description.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = selectedCategory === 'Todas' || e.category === selectedCategory
    const matchesStatus = selectedStatus === 'Todos' || e.status === selectedStatus

    return matchesSearch && matchesCategory && matchesStatus
  })

  // Acciones
  const handleOpenCreate = () => {
    setEditingEvent(null)
    setIsFormOpen(true)
  }

  const handleOpenEdit = (event: PlanEvent) => {
    setEditingEvent(event)
    setIsFormOpen(true)
  }

  const handleSaveForm = async (
    data: Omit<PlanEvent, 'id' | 'createdAt' | 'updatedAt'>
  ) => {
    if (editingEvent) {
      await onUpdateEvent(editingEvent.id, data)
      showToast('¡Plan actualizado correctamente! ✨')
    } else {
      await onCreateEvent(data)
      showToast('¡Nuevo plan creado con éxito! 🎉')
    }
  }

  const handleQuickStatusChange = async (event: PlanEvent, newStatus: EventStatus) => {
    await onUpdateEvent(event.id, { status: newStatus })
    showToast(`Estado de "${event.title}" cambiado a ${newStatus}`)
  }

  const handleQuickDateChange = async (event: PlanEvent, newDate: string) => {
    if (!newDate || newDate === event.date) return
    await onUpdateEvent(event.id, { date: newDate })
    showToast(`Fecha de "${event.title}" cambiada a ${newDate} 📅`)
  }

  const handleConfirmDelete = async () => {
    if (!deleteCandidate) return
    await onDeleteEvent(deleteCandidate.id)
    showToast(`Plan "${deleteCandidate.title}" eliminado`)
    setDeleteCandidate(null)
  }

  const handleReset = async () => {
    if (window.confirm('¿Estás seguro de restaurar los eventos iniciales de ejemplo? Esto reemplazará los cambios locales.')) {
      await onResetDefaults()
      showToast('Eventos restablecidos a los valores por defecto 🎲')
    }
  }

  // Exportar JSON
  const handleExport = async () => {
    const json = await eventsService.exportEventsJSON()
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `random-plans-bogota-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    showToast('Copia de seguridad JSON descargada 💾')
  }

  // Importar JSON
  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = async (event) => {
      try {
        const text = event.target?.result as string
        await eventsService.importEventsJSON(text)
        showToast('¡Eventos importados exitosamente!')
      } catch {
        alert('Error al importar el archivo JSON. Verifica que sea un formato válido de eventos.')
      }
    }
    reader.readAsText(file)
  }

  // Estadísticas rápidas para el panel de administración
  const confirmedCount = events.filter((e) => e.status === 'Confirmado').length
  const tentativeCount = events.filter((e) => e.status === 'Por confirmar').length
  const finishedCount = events.filter((e) => e.status === 'Finalizado').length

  return (
    <div className="py-8 max-w-6xl mx-auto px-4 sm:px-6">
      {/* Toast flotante */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white text-xs sm:text-sm font-bold px-4 py-3 rounded-2xl shadow-xl border border-slate-700 flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Cabecera del Dashboard */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-purple-700 mb-1">
            <Shield className="w-4 h-4" />
            <span>Panel de Gestión • Bogotá</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span>Administración de Planes 🎲</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Crea, edita, cambia el estado y administra las actividades de Random Plans.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Ver Sitio Público</span>
          </Link>

          <button
            onClick={handleOpenCreate}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 shadow-md shadow-purple-600/25 active:scale-95 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Nuevo Plan</span>
          </button>
        </div>
      </div>

      {/* Tarjetas de Estadísticas del Admin */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 my-6">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Total Planes
          </div>
          <div className="text-2xl font-black text-slate-900 mt-1">{events.length}</div>
        </div>

        <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-100 shadow-2xs">
          <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
            Confirmados
          </div>
          <div className="text-2xl font-black text-emerald-700 mt-1">{confirmedCount}</div>
        </div>

        <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-100 shadow-2xs">
          <div className="text-xs font-bold text-amber-800 uppercase tracking-wider">
            Por Confirmar
          </div>
          <div className="text-2xl font-black text-amber-700 mt-1">{tentativeCount}</div>
        </div>

        <div className="bg-slate-100 p-4 rounded-2xl border border-slate-200 shadow-2xs">
          <div className="text-xs font-bold text-slate-600 uppercase tracking-wider">
            Finalizados
          </div>
          <div className="text-2xl font-black text-slate-700 mt-1">{finishedCount}</div>
        </div>
      </div>

      {/* Banner de Sincronización en la Nube */}
      <div className={`p-4 rounded-2xl border mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
        eventsService.isCloudConnected()
          ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950'
          : 'bg-purple-50/80 border-purple-200 text-purple-950'
      }`}>
        <div className="flex items-start gap-2.5">
          <span className="text-base shrink-0">
            {eventsService.isCloudConnected() ? '🟢' : '📱'}
          </span>
          <div>
            <div className="font-bold text-sm">
              {eventsService.isCloudConnected()
                ? 'Sincronización en vivo activa (Supabase)'
                : 'Modo de Edición de Planes'}
            </div>
            <p className="text-slate-600 mt-0.5 leading-relaxed">
              {eventsService.isCloudConnected()
                ? 'Tus modificaciones de fechas y planes se guardan en la nube y se reflejan al instante en los celulares de todos los miembros de la comunidad.'
                : 'Puedes modificar las fechas y estados directamente desde este panel. Para sincronizar en vivo con todos los celulares en Vercel, conecta tu proyecto gratuito de Supabase (o pídeme el cambio en el chat y lo actualizo al instante en el código público).'}
            </p>
          </div>
        </div>
      </div>

      {/* Barra de Búsqueda, Filtros y Herramientas */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-xs mb-6 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Búsqueda */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar plan..."
              className="w-full pl-10 pr-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20"
            />
          </div>

          {/* Filtro de Categoría */}
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as EventCategory | 'Todas')}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-none"
            >
              <option value="Todas">Todas las categorías</option>
              {ALL_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORIES_META[cat].emoji} {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Filtro de Estado */}
          <div>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as EventStatus | 'Todos')}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm focus:bg-white focus:outline-none"
            >
              <option value="Todos">Todos los estados</option>
              {ALL_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {STATUS_META[st].iconEmoji} {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Herramientas de respaldo / reset */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-slate-500 font-medium">
            Mostrando {filteredEvents.length} de {events.length} planes
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExport}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
              title="Descargar copia de seguridad en JSON"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Exportar JSON</span>
            </button>

            <label
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
              title="Importar planes desde archivo JSON"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Importar JSON</span>
              <input
                type="file"
                accept=".json"
                onChange={handleImportFile}
                className="hidden"
              />
            </label>

            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors"
              title="Restaurar datos semilla originales"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restablecer Ejemplo</span>
            </button>
          </div>
        </div>
      </div>

      {/* Lista / Tabla de eventos */}
      {filteredEvents.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-slate-300">
          <p className="text-sm text-slate-500 mb-3">No hay planes que coincidan con la búsqueda.</p>
          <button
            onClick={handleOpenCreate}
            className="text-xs font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 px-4 py-2 rounded-xl"
          >
            + Crear un nuevo plan ahora
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredEvents.map((event) => {
            const cat = CATEGORIES_META[event.category] || CATEGORIES_META['Otros']
            const status = STATUS_META[event.status]

            return (
              <div
                key={event.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-2xs hover:border-purple-200 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                {/* Info básica */}
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center text-2xl shrink-0 shadow-2xs">
                    {cat.emoji}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-purple-700 inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatFriendlyDate(event.date)}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-xs text-slate-500 inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatFriendlyTime(event.time)}
                      </span>
                      <span className="text-slate-300">•</span>
                      <span className="text-[11px] font-semibold px-2 py-0.2 rounded-full bg-slate-100 text-slate-700">
                        {cat.label}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900 truncate">
                      {event.title}
                    </h3>

                    <div className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                      <span className="truncate">{event.location}</span>
                    </div>
                  </div>
                </div>

                {/* Controles de estado y acciones */}
                <div className="flex flex-wrap items-center justify-between md:justify-end gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 shrink-0">
                  {/* Selector rápido de fecha */}
                  <div
                    className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded-xl text-xs font-bold text-slate-700 hover:border-purple-300 transition-colors"
                    title="Modificar fecha del plan"
                  >
                    <Calendar className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                    <input
                      type="date"
                      value={event.date}
                      onChange={(e) => handleQuickDateChange(event, e.target.value)}
                      className="bg-transparent text-xs font-bold text-slate-800 focus:outline-none cursor-pointer"
                    />
                  </div>

                  {/* Selector rápido de estado */}
                  <div className="flex items-center gap-1">
                    <select
                      value={event.status}
                      onChange={(e) => handleQuickStatusChange(event, e.target.value as EventStatus)}
                      className={`text-xs font-bold py-1.5 px-2.5 rounded-xl border transition-colors cursor-pointer ${status.badgeClass}`}
                    >
                      {ALL_STATUSES.map((st) => (
                        <option key={st} value={st} className="bg-white text-slate-900 font-medium">
                          {STATUS_META[st].iconEmoji} {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Botones de acción */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setPreviewEvent(event)}
                      className="p-2 rounded-xl text-slate-500 hover:text-purple-700 hover:bg-purple-50 transition-colors"
                      title="Vista previa del modal público"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => handleOpenEdit(event)}
                      className="p-2 rounded-xl text-slate-500 hover:text-indigo-700 hover:bg-indigo-50 transition-colors"
                      title="Editar plan"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => setDeleteCandidate(event)}
                      className="p-2 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      title="Eliminar plan"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Modal de Crear/Editar Plan */}
      <EventForm
        isOpen={isFormOpen}
        initialEvent={editingEvent}
        onClose={() => setIsFormOpen(false)}
        onSave={handleSaveForm}
      />

      {/* Modal de Vista Previa */}
      <EventModal
        event={previewEvent}
        onClose={() => setPreviewEvent(null)}
      />

      {/* Modal de Confirmación de Eliminación */}
      {deleteCandidate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-slate-200">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center mb-3">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-black text-slate-900 mb-1">¿Eliminar este plan?</h3>
            <p className="text-xs text-slate-600 mb-4">
              Se eliminará permanentemente "{deleteCandidate.title}". Esta acción no se puede deshacer.
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setDeleteCandidate(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-rose-600 hover:bg-rose-700"
              >
                Sí, eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
