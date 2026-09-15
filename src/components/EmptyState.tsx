import React from 'react'
import { Sparkles } from 'lucide-react'

interface EmptyStateProps {
  title?: string
  message?: string
  onReset?: () => void
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No hay planes con estos filtros',
  message = 'Intenta seleccionar otra categoría o restablecer el filtro para ver qué más hay.',
  onReset,
}) => {
  return (
    <div className="text-center py-12 px-4 rounded-3xl bg-white border border-dashed border-slate-300 my-6">
      <div className="w-16 h-16 rounded-3xl bg-purple-50 text-purple-600 flex items-center justify-center mx-auto text-3xl mb-3">
        🎲
      </div>
      <h3 className="text-lg font-black text-slate-800 mb-1">{title}</h3>
      <p className="text-xs sm:text-sm text-slate-500 max-w-sm mx-auto mb-5 leading-relaxed">
        {message}
      </p>
      {onReset && (
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 rounded-xl transition-colors active:scale-95"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Ver todos los planes</span>
        </button>
      )}
    </div>
  )
}
