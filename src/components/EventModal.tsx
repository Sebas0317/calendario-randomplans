import React, { useEffect, useState } from 'react'
import {
  X,
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  Share2,
  ExternalLink,
  Info,
  Check,
  ChevronLeft,
  ChevronRight,
  Camera,
} from 'lucide-react'
import type { PlanEvent } from '../types'
import { CATEGORIES_META, STATUS_META, COMMUNITY_CONFIG } from '../constants/categories'
import { formatFriendlyDate, formatFriendlyTime } from '../utils/dateUtils'

interface EventModalProps {
  event: PlanEvent | null
  onClose: () => void
}

interface EventModalInnerProps {
  event: PlanEvent
  onClose: () => void
}

const EventModalInner: React.FC<EventModalInnerProps> = ({ event, onClose }) => {
  const [copied, setCopied] = useState(false)
  const [imgIndex, setImgIndex] = useState(0)

  // Cerrar con la tecla Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  // Bloquear scroll de fondo cuando el modal esté abierto
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  const catMeta = CATEGORIES_META[event.category] || CATEGORIES_META['Otros']
  const statusMeta = STATUS_META[event.status] || STATUS_META['Por confirmar']

  // Array de todas las fotos disponibles para este evento
  const eventImages: string[] =
    event.images && event.images.length > 0
      ? event.images
      : event.image
      ? [event.image]
      : []

  const currentImage = eventImages[imgIndex] || event.image

  // Generar enlace de WhatsApp para este plan si no tiene uno específico
  const whatsappUrl =
    event.link && event.link.trim() !== ''
      ? event.link
      : `https://chat.whatsapp.com/DI10F3Yaq8XJAsxML4XmKQ`

  // Enlace a Google Maps para la ubicación
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    event.location + ' Bogotá'
  )}`

  // Función para copiar link o compartir
  const handleShare = async () => {
    const shareText = `🎲 Plan en Bogotá: ${event.title}\n📅 ${formatFriendlyDate(event.date)} a las ${formatFriendlyTime(event.time)}\n📍 ${event.location}\nÚnete aquí: ${window.location.href}`

    if (navigator.share) {
      try {
        await navigator.share({
          title: event.title,
          text: shareText,
          url: window.location.href,
        })
        return
      } catch {
        // Fallback a clipboard
      }
    }

    try {
      await navigator.clipboard.writeText(shareText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Ignorar error si no hay permisos
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      {/* Fondo oscuro con desenfoque */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
      />

      {/* Tarjeta del modal */}
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden z-10 my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Cabecera / Imagen Carousel */}
        <div className="relative h-56 sm:h-64 bg-slate-950 overflow-hidden group/gallery">
          {currentImage ? (
            <img
              src={currentImage}
              alt={`${event.title} - Foto ${imgIndex + 1}`}
              className="w-full h-full object-cover transition-all duration-300"
            />
          ) : (
            <div
              className={`w-full h-full bg-gradient-to-tr ${catMeta.cardBg} flex items-center justify-center`}
            >
              <span className="text-7xl filter drop-shadow-sm">{catMeta.emoji}</span>
            </div>
          )}

          {/* Sombra para contrastar el botón de cerrar */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/50 pointer-events-none" />

          {/* Botón Cerrar */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/50 text-white hover:bg-black/80 flex items-center justify-center transition-colors backdrop-blur-xs z-20"
            title="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Badge contador de fotos si hay varias */}
          {eventImages.length > 1 && (
            <div className="absolute top-3 left-3 z-20">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-black bg-black/60 text-white backdrop-blur-xs shadow-xs">
                <Camera className="w-3.5 h-3.5 text-purple-300" />
                <span>Foto {imgIndex + 1} de {eventImages.length}</span>
              </span>
            </div>
          )}

          {/* Controles anterior y siguiente si hay múltiples fotos */}
          {eventImages.length > 1 && (
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setImgIndex((prev) => (prev > 0 ? prev - 1 : eventImages.length - 1))
                }}
                className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-all z-20 active:scale-95 shadow-md"
                title="Foto anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setImgIndex((prev) => (prev < eventImages.length - 1 ? prev + 1 : 0))
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-all z-20 active:scale-95 shadow-md"
                title="Foto siguiente"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Badges sobre la imagen */}
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 z-20">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-black bg-white/95 backdrop-blur-xs text-slate-900 shadow-sm">
              <span>{catMeta.emoji}</span>
              <span>{catMeta.label}</span>
            </span>

            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-black backdrop-blur-md shadow-sm ${
                event.status === 'Confirmado'
                  ? 'bg-emerald-500 text-white'
                  : event.status === 'Por confirmar'
                  ? 'bg-amber-500 text-white'
                  : event.status === 'Cancelado'
                  ? 'bg-rose-500 text-white'
                  : 'bg-slate-700 text-white'
              }`}
            >
              <span>{statusMeta.iconEmoji}</span>
              <span>{statusMeta.label}</span>
            </span>
          </div>
        </div>

        {/* Tira de miniaturas cuando hay más de 1 foto */}
        {eventImages.length > 1 && (
          <div className="bg-slate-950 px-4 py-2.5 flex items-center gap-2 overflow-x-auto border-t border-white/10">
            {eventImages.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setImgIndex(idx)}
                className={`relative w-14 h-14 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                  imgIndex === idx
                    ? 'border-purple-400 scale-105 shadow-md shadow-purple-500/30'
                    : 'border-transparent opacity-50 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`Miniatura ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        {/* Cuerpo con los detalles */}
        <div className="p-5 sm:p-6 space-y-4">
          {/* Título */}
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
            {event.title}
          </h2>

          {/* Fecha, Hora y Ubicación */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 text-xs sm:text-sm">
            <div className="flex items-center gap-2 text-slate-700 font-semibold">
              <Calendar className="w-4 h-4 text-purple-600 shrink-0" />
              <span>{formatFriendlyDate(event.date)}</span>
            </div>

            <div className="flex items-center gap-2 text-slate-700 font-semibold">
              <Clock className="w-4 h-4 text-purple-600 shrink-0" />
              <span>{formatFriendlyTime(event.time)}</span>
            </div>

            <div className="sm:col-span-2 flex items-start justify-between gap-2 pt-1 text-slate-600 border-t border-slate-200/60">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-rose-500 shrink-0" />
                <span className="font-medium text-xs leading-tight">{event.location}</span>
              </div>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-bold text-purple-700 hover:text-purple-900 inline-flex items-center gap-1 shrink-0"
              >
                <span>Ver mapa</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Descripción */}
          <div>
            <h4 className="text-xs font-black uppercase text-slate-400 tracking-wider mb-1">
              📝 Sobre el plan
            </h4>
            <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {event.description}
            </p>
          </div>

          {/* Información adicional / qué llevar */}
          {event.extraInfo && (
            <div className="p-3.5 bg-purple-50/70 border border-purple-100 rounded-2xl">
              <div className="flex items-center gap-1.5 text-xs font-bold text-purple-900 mb-1">
                <Info className="w-3.5 h-3.5 text-purple-700" />
                <span>👥 Información adicional / Recomendaciones</span>
              </div>
              <p className="text-xs text-purple-950/80 leading-relaxed whitespace-pre-line">
                {event.extraInfo}
              </p>
            </div>
          )}

          {/* Acciones principales */}
          <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-stretch gap-2.5">
            {/* Botón principal */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex-1 inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-2xl text-sm font-black text-white shadow-md active:scale-95 transition-all text-center ${
                event.status === 'Finalizado'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 shadow-purple-600/25'
                  : 'bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 shadow-emerald-500/25'
              }`}
            >
              <MessageCircle className="w-4 h-4 fill-white/20" />
              <span>
                {event.status === 'Finalizado'
                  ? 'Plan ya realizado · Unirme a la comunidad'
                  : 'Unirme al plan'}
              </span>
            </a>

            {/* Botón de Compartir */}
            <button
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 active:scale-95 transition-all"
              title="Compartir plan"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-700 font-extrabold">¡Copiado!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  <span>Compartir</span>
                </>
              )}
            </button>
          </div>

          <div className="text-center">
            <span className="text-[11px] text-slate-400">
              {COMMUNITY_CONFIG.name} • {COMMUNITY_CONFIG.slogan}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export const EventModal: React.FC<EventModalProps> = ({ event, onClose }) => {
  if (!event) return null
  return <EventModalInner key={event.id} event={event} onClose={onClose} />
}
