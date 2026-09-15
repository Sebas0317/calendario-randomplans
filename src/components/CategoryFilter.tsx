import React from 'react'
import { Search, Calendar, X, Sparkles } from 'lucide-react'
import type { EventCategory } from '../types'
import { ALL_CATEGORIES, CATEGORIES_META } from '../constants/categories'

interface CategoryFilterProps {
  selectedCategory: EventCategory | 'Todas'
  onSelectCategory: (category: EventCategory | 'Todas') => void
  onlyNext7Days: boolean
  onToggleNext7Days: (val: boolean) => void
  searchQuery: string
  onSearchChange: (query: string) => void
  totalCount: number
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onSelectCategory,
  onlyNext7Days,
  onToggleNext7Days,
  searchQuery,
  onSearchChange,
  totalCount,
}) => {
  const hasActiveFilters = selectedCategory !== 'Todas' || onlyNext7Days || searchQuery.trim() !== ''

  const handleClearFilters = () => {
    onSelectCategory('Todas')
    onToggleNext7Days(false)
    onSearchChange('')
  }

  return (
    <div className="space-y-3.5 my-6">
      {/* Barra superior con Buscador y Toggle de 7 días */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Buscador de planes */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar por plan, lugar o palabra clave (ej. Chapinero, tacos...)"
            className="w-full pl-10 pr-9 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs sm:text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500 transition-all shadow-2xs"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded-full"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Filtro rápido: Próximos 7 días */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => onToggleNext7Days(!onlyNext7Days)}
            className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border transition-all active:scale-95 ${
              onlyNext7Days
                ? 'bg-amber-500 text-white border-amber-600 shadow-sm shadow-amber-500/25'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
            }`}
          >
            <Calendar className={`w-4 h-4 ${onlyNext7Days ? 'text-white' : 'text-amber-500'}`} />
            <span>📅 Próximos 7 días</span>
          </button>

          {hasActiveFilters && (
            <button
              onClick={handleClearFilters}
              className="inline-flex items-center gap-1 px-3 py-2.5 rounded-2xl text-xs font-semibold text-slate-500 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 transition-colors"
              title="Restablecer filtros"
            >
              <X className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Limpiar</span>
            </button>
          )}
        </div>
      </div>

      {/* Pestañas de categorías con scroll horizontal suave en móvil */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1.5 pt-0.5 -mx-4 px-4 sm:mx-0 sm:px-0 no-scrollbar">
        {/* Opción Todas */}
        <button
          onClick={() => onSelectCategory('Todas')}
          className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all active:scale-95 ${
            selectedCategory === 'Todas'
              ? 'bg-purple-600 text-white shadow-sm shadow-purple-600/30'
              : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Todas</span>
          <span
            className={`ml-1 text-[11px] px-1.5 py-0.2 rounded-full ${
              selectedCategory === 'Todas' ? 'bg-purple-700 text-purple-100' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {totalCount}
          </span>
        </button>

        {/* Cada categoría individual */}
        {ALL_CATEGORIES.map((cat) => {
          const meta = CATEGORIES_META[cat]
          const isSelected = selectedCategory === cat

          return (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all active:scale-95 ${
                isSelected
                  ? 'bg-slate-900 text-white font-bold shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300'
              }`}
            >
              <span>{meta.emoji}</span>
              <span>{meta.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
