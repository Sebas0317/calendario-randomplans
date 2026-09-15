import React, { useState } from 'react'
import { X, Calendar, Clock, MapPin, Tag, Image, MessageCircle, Info, Sparkles } from 'lucide-react'
import type { PlanEvent, EventCategory, EventStatus } from '../../types'
import { ALL_CATEGORIES, ALL_STATUSES, CATEGORIES_META } from '../../constants/categories'
import { formatToDateKey } from '../../utils/dateUtils'

interface EventFormProps {
  initialEvent?: PlanEvent | null
  isOpen: boolean
  onClose: () => void
  onSave: (eventData: Omit<PlanEvent, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>
}

// Sugerencias de imágenes (fotos reales de la comunidad + sugerencias de alta calidad)
const IMAGE_PRESETS = [
  { label: '📸 Tacos (Comunidad)', url: '/images/tacos/tacos-1.jpeg' },
  { label: '📸 Tacos 2 (Comunidad)', url: '/images/tacos/tacos-2.jpeg' },
  { label: '📸 Cumple Steve (Comunidad)', url: '/images/cumple-steve/steve-1.jpeg' },
  { label: '📸 Museo Nacional (Comunidad)', url: '/images/museo-nacional/museo-1.jpeg' },
  { label: '☕ Altillo Café', url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80' },
  { label: '🚲 Ciclovía', url: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1000&q=80' },
  { label: '🍔 Hamburguesa', url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=80' },
  { label: '🎲 Juegos de Mesa', url: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=1000&q=80' },
  { label: '⚽ Fútbol', url: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=1000&q=80' },
]

interface EventFormInnerProps {
  initialEvent?: PlanEvent | null
  onClose: () => void
  onSave: (eventData: Omit<PlanEvent, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>
}

const EventFormInner: React.FC<EventFormInnerProps> = ({
  initialEvent,
  onClose,
  onSave,
}) => {
  const [title, setTitle] = useState(initialEvent?.title || '')
  const [description, setDescription] = useState(initialEvent?.description || '')
  const [date, setDate] = useState(initialEvent?.date || formatToDateKey(new Date()))
  const [time, setTime] = useState(initialEvent?.time || '19:00')
  const [location, setLocation] = useState(initialEvent?.location || 'Bogotá')
  const [category, setCategory] = useState<EventCategory>(initialEvent?.category || 'Social')
  const [status, setStatus] = useState<EventStatus>(initialEvent?.status || 'Confirmado')
  const [image, setImage] = useState(initialEvent?.image || '')
  const [link, setLink] = useState(initialEvent?.link || '')
  const [extraInfo, setExtraInfo] = useState(initialEvent?.extraInfo || '')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !date || !time || !location.trim() || !description.trim()) {
      setErrorMsg('Por favor completa los campos obligatorios (*)')
      return
    }

    try {
      setIsSubmitting(true)
      setErrorMsg('')
      await onSave({
        title: title.trim(),
        description: description.trim(),
        date,
        time,
        location: location.trim(),
        category,
        status,
        image: image.trim() || undefined,
        link: link.trim() || undefined,
        extraInfo: extraInfo.trim() || undefined,
      })
      onClose()
    } catch (err) {
      console.error(err)
      setErrorMsg('Ocurrió un error al guardar el evento.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 my-8">
        {/* Cabecera del formulario */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/70">
          <div className="flex items-center gap-2">
            <span className="text-xl">🎲</span>
            <h3 className="text-lg font-black text-slate-900">
              {initialEvent ? 'Editar Plan' : 'Crear Nuevo Plan'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs font-bold text-rose-700">
              {errorMsg}
            </div>
          )}

          {/* Título */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Nombre del Plan *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej: Tacos y Chelas en Chapinero 🌮"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
            />
          </div>

          {/* Categoría y Estado */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                <Tag className="w-3.5 h-3.5 text-purple-600" />
                <span>Categoría *</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as EventCategory)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 font-medium"
              >
                {ALL_CATEGORIES.map((cat) => {
                  const meta = CATEGORIES_META[cat]
                  return (
                    <option key={cat} value={cat}>
                      {meta.emoji} {meta.label}
                    </option>
                  )
                })}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Estado *
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as EventStatus)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500 font-medium"
              >
                {ALL_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Fecha y Hora */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-purple-600" />
                <span>Fecha *</span>
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-purple-600" />
                <span>Hora *</span>
              </label>
              <input
                type="time"
                required
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
              />
            </div>
          </div>

          {/* Ubicación */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-rose-500" />
              <span>Ubicación en Bogotá *</span>
            </label>
            <input
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Ej: Taquería La Lupita - Chapinero Alto, Bogotá"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
            />
          </div>

          {/* Descripción */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Descripción del Plan *
            </label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="¿De qué trata el plan? ¿Qué vamos a hacer?"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
            />
          </div>

          {/* Información adicional */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
              <Info className="w-3.5 h-3.5 text-purple-600" />
              <span>Información adicional / Recomendaciones (Opcional)</span>
            </label>
            <textarea
              rows={2}
              value={extraInfo}
              onChange={(e) => setExtraInfo(e.target.value)}
              placeholder="Punto de encuentro específico, qué llevar, presupuesto estimado o tips..."
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
            />
          </div>

          {/* Enlace de WhatsApp */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>Enlace de WhatsApp para "Unirme al plan" (Opcional)</span>
            </label>
            <input
              type="url"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://chat.whatsapp.com/... o https://wa.me/..."
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              Si se deja vacío, generará automáticamente un enlace al WhatsApp de contacto con el nombre de este plan.
            </p>
          </div>

          {/* URL de Imagen */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
              <Image className="w-3.5 h-3.5 text-indigo-600" />
              <span>URL de Imagen de Portada (Opcional)</span>
            </label>
            <input
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
            />

            {/* Presets rápidos para elegir foto */}
            <div className="mt-2">
              <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1 mb-1">
                <Sparkles className="w-3 h-3 text-purple-600" />
                <span>O elige una foto sugerida con 1 clic:</span>
              </span>
              <div className="flex flex-wrap gap-1.5">
                {IMAGE_PRESETS.map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => setImage(preset.url)}
                    className="text-[10px] font-semibold px-2 py-1 rounded-lg bg-slate-100 hover:bg-purple-100 text-slate-700 hover:text-purple-800 transition-colors"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Botones de acción */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Cancelar
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl text-xs sm:text-sm font-black text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 shadow-md shadow-purple-600/20 active:scale-95 transition-all disabled:opacity-50"
            >
              {isSubmitting ? 'Guardando...' : initialEvent ? 'Guardar Cambios' : 'Crear Plan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export const EventForm: React.FC<EventFormProps> = ({
  initialEvent,
  isOpen,
  onClose,
  onSave,
}) => {
  if (!isOpen) return null

  return (
    <EventFormInner
      key={initialEvent?.id || 'new-event'}
      initialEvent={initialEvent}
      onClose={onClose}
      onSave={onSave}
    />
  )
}
